import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { validateEnquiry } from '../../../lib/enquiry';

export const runtime = 'nodejs';

const MAX_BODY_SIZE = 20_000;

const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

function isValidOrigin(request: Request): boolean {
    const origin = request.headers.get('origin');
    const appOrigin = process.env.APP_ORIGIN;

    if (!origin || !appOrigin) return false;

    try {
        return new URL(origin).origin === new URL(appOrigin).origin;
    } catch {
        return false;
    }
}

async function readLimitedBody(request: Request): Promise<string> {
    if (!request.body) throw new Error('empty_body');

    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;

    try {
        while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            total += value.byteLength;

            if (total > MAX_BODY_SIZE) {
                await reader.cancel();
                throw new Error('too_large');
            }

            chunks.push(value);
        }
    } finally {
        reader.releaseLock();
    }

    const body = new Uint8Array(total);
    let offset = 0;

    for (const chunk of chunks) {
        body.set(chunk, offset);
        offset += chunk.byteLength;
    }

    return new TextDecoder('utf-8', { fatal: true }).decode(body);
}

export async function POST(request: Request) {
    // 1. CSRF protection
    if (!isValidOrigin(request)) {
        return NextResponse.json({ code: 'forbidden' }, { status: 403 });
    }

    // 2. Content type validation
    const contentType = request.headers.get('content-type') ?? '';

    if (!contentType.toLowerCase().startsWith('application/json')) {
        return NextResponse.json({ code: 'unsupported_media_type' }, { status: 415 });
    }

    // 3. Early payload-size check
    const contentLength = Number(request.headers.get('content-length') ?? 0);

    if (contentLength > MAX_BODY_SIZE) {
        return NextResponse.json({ code: 'too_large' }, { status: 413 });
    }

    // 4. Read and parse body safely
    let body: unknown;

    try {
        const raw = await readLimitedBody(request);
        body = JSON.parse(raw);
    } catch (error) {
        if (error instanceof Error && error.message === 'too_large') {
            return NextResponse.json({ code: 'too_large' }, { status: 413 });
        }

        return NextResponse.json({ code: 'invalid' }, { status: 400 });
    }

    // 5. Validate enquiry
    const result = validateEnquiry(body);

    if (!result.ok) {
        return NextResponse.json({ code: 'invalid', errors: result.errors }, { status: 400 });
    }

    // 6. SMTP configuration
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    const to = process.env.ENQUIRY_TO_EMAIL;
    const from = process.env.ENQUIRY_FROM_EMAIL;

    if (!host || !port || !user || !pass || !to || !from) {
        return NextResponse.json({ code: 'not_configured' }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
    });

    const d = result.data;

    const text = [
        `Name: ${oneLine(d.name)}`,
        `Email: ${d.email}`,
        `Company: ${oneLine(d.company) || '-'}`,
        `Project type: ${d.projectType}`,
        `Budget: ${d.budget || 'Not provided'}`,
        '',
        'Description:',
        d.description,
    ].join('\n');

    try {
        await transporter.sendMail({
            from,
            to,
            replyTo: d.email,
            subject: `New project enquiry: ${oneLine(d.name)}`,
            text,
        });

        return NextResponse.json({ ok: true });
    } catch (error) {
        console.error('Enquiry email delivery failed:', error);

        return NextResponse.json({ code: 'delivery_failed' }, { status: 502 });
    } finally {
        transporter.close();
    }
}
