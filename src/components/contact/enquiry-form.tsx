'use client';

import { useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { BUDGET_OPTIONS, CONTACT, PROJECT_TYPE_OPTIONS } from '../../lib/constants';
import { EMPTY_ENQUIRY, validateEnquiry, type EnquiryErrors, type EnquiryInput } from '../../lib/enquiry';

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'unavailable';

const control =
    'mt-2 block min-h-11 w-full border border-ink/30 bg-paper px-3 py-2.5 text-base text-ink placeholder:text-muted-light focus-visible:border-verdigris';

function Field({
    id,
    label,
    optional,
    error,
    children,
}: {
    id: string;
    label: string;
    optional?: boolean;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label htmlFor={id} className="text-sm font-medium">
                {label}
                {optional && <span className="ml-2 font-normal text-muted-light">(optional)</span>}
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} className="mt-2 text-sm text-[#9b1c1c]">
                    {error}
                </p>
            )}
        </div>
    );
}

export function EnquiryForm({ whatsappHref }: { whatsappHref: string }) {
    const [values, setValues] = useState<EnquiryInput>(EMPTY_ENQUIRY);
    const [errors, setErrors] = useState<EnquiryErrors>({});
    const [status, setStatus] = useState<Status>('idle');

    const set =
        (k: keyof EnquiryInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
            setValues((v) => ({ ...v, [k]: e.target.value }));

    const aria = (k: keyof EnquiryInput) => ({
        'aria-invalid': errors[k] ? true : undefined,
        'aria-describedby': errors[k] ? `enquiry-${k}-error` : undefined,
    });

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (status === 'submitting') return;

        const result = validateEnquiry(values);
        if (!result.ok) {
            setErrors(result.errors);
            setStatus('idle');
            const first = Object.keys(result.errors)[0];
            requestAnimationFrame(() => document.getElementById(`enquiry-${first}`)?.focus());
            return;
        }

        setErrors({});
        setStatus('submitting');
        try {
            const res = await fetch('/api/enquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(result.data),
            });
            const data = (await res.json().catch(() => ({}))) as {
                ok?: boolean;
                code?: string;
                errors?: EnquiryErrors;
            };

            if (res.ok && data.ok === true) {
                setValues(EMPTY_ENQUIRY);
                setStatus('success');
            } else if (res.status === 503 || data.code === 'not_configured') {
                setStatus('unavailable');
            } else if (res.status === 400 && data.errors) {
                setErrors(data.errors);
                setStatus('idle');
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    }

    const fallback = (
        <p className="mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:gap-6">
            <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-medium text-verdigris underline-offset-4 hover:underline"
            >
                <MessageCircle aria-hidden className="size-4" /> WhatsApp {CONTACT.whatsappDisplay}
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex min-h-11 items-center gap-2 font-medium text-verdigris underline-offset-4 hover:underline"
            >
                <Mail aria-hidden className="size-4" /> {CONTACT.email}
            </a>
        </p>
    );

    return (
        <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Project enquiry">
            <div className="grid gap-6 sm:grid-cols-2">
                <Field id="enquiry-name" label="Name" error={errors.name}>
                    <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={set('name')}
                        className={control}
                        {...aria('name')}
                    />
                </Field>
                <Field id="enquiry-email" label="Email" error={errors.email}>
                    <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={set('email')}
                        className={control}
                        {...aria('email')}
                    />
                </Field>
            </div>

            <Field id="enquiry-company" label="Company" optional error={errors.company}>
                <input
                    id="enquiry-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={values.company}
                    onChange={set('company')}
                    className={control}
                    {...aria('company')}
                />
            </Field>

            <div className="grid gap-6 sm:grid-cols-2">
                <Field id="enquiry-projectType" label="Project type" error={errors.projectType}>
                    <select
                        id="enquiry-projectType"
                        name="projectType"
                        required
                        value={values.projectType}
                        onChange={set('projectType')}
                        className={control}
                        {...aria('projectType')}
                    >
                        <option value="">Select a project type</option>
                        {PROJECT_TYPE_OPTIONS.map((o) => (
                            <option key={o} value={o}>
                                {o}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field id="enquiry-budget" label="Approximate budget" optional error={errors.budget}>
                    <select
                        id="enquiry-budget"
                        name="budget"
                        value={values.budget}
                        onChange={set('budget')}
                        className={control}
                        {...aria('budget')}
                    >
                        <option value="">Select a range</option>
                        {BUDGET_OPTIONS.map((o) => (
                            <option key={o} value={o}>
                                {o}
                            </option>
                        ))}
                    </select>
                </Field>
            </div>

            <Field id="enquiry-description" label="Project description" error={errors.description}>
                <textarea
                    id="enquiry-description"
                    name="description"
                    rows={6}
                    required
                    value={values.description}
                    onChange={set('description')}
                    placeholder="What does your business do today, and what should the software change?"
                    className={control}
                    {...aria('description')}
                />
            </Field>

            {/* Honeypot: hidden from people and assistive technology */}
            <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="enquiry-website">Leave this field empty</label>
                <input
                    id="enquiry-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={set('website')}
                />
            </div>

            <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-12 items-center justify-center bg-ink px-8 font-medium text-paper transition-colors hover:bg-verdigris disabled:cursor-not-allowed disabled:opacity-60"
            >
                {status === 'submitting' ? 'Sending…' : 'Send Enquiry'}
            </button>

            <div role="status" aria-live="polite" className="text-sm">
                {status === 'success' && (
                    <p className="border border-verdigris p-4 text-verdigris">
                        Thank you. Your enquiry has been sent to NodeStudio.
                    </p>
                )}
                {status === 'unavailable' && (
                    <div className="border border-ink/30 p-4">
                        <p>
                            The enquiry form is not available right now, and your message has not been sent. Please
                            contact NodeStudio directly:
                        </p>
                        {fallback}
                    </div>
                )}
                {status === 'error' && (
                    <div className="border border-[#9b1c1c] p-4">
                        <p className="text-[#9b1c1c]">
                            Something went wrong and your message has not been sent. Your details are still in the form,
                            so you can try again, or contact NodeStudio directly:
                        </p>
                        {fallback}
                    </div>
                )}
            </div>
        </form>
    );
}
