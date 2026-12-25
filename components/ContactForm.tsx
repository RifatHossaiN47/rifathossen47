"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof FormFields, string>>;

export function ContactForm() {
  const [fields, setFields] = useState<FormFields>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function validateField(key: keyof FormFields, value: string): string | undefined {
    const trimmed = value.trim();
    if (!trimmed) {
      return `Please enter your ${key}.`;
    }
    if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid email address (for example, name@domain.com).";
    }
    if (key === "message" && trimmed.length < 10) {
      return "Please provide a short note of at least 10 characters.";
    }
    return undefined;
  }

  function handleBlur(key: keyof FormFields) {
    if (!fields[key].trim() && !errors[key]) return;
    const msg = validateField(key, fields[key]);
    setErrors((prev) => ({ ...prev, [key]: msg }));
  }

  function handleChange(key: keyof FormFields, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      const msg = validateField(key, value);
      setErrors((prev) => ({ ...prev, [key]: msg }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors: FieldErrors = {
      name: validateField("name", fields.name),
      email: validateField("email", fields.email),
      subject: validateField("subject", fields.subject),
      message: validateField("message", fields.message),
    };
    setErrors(nextErrors);

    const firstInvalid = (["name", "email", "subject", "message"] as const).find(
      (k) => Boolean(nextErrors[k])
    );

    if (firstInvalid) {
      const refMap = {
        name: nameRef,
        email: emailRef,
        subject: subjectRef,
        message: messageRef,
      };
      refMap[firstInvalid].current?.focus();
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error(
        `Messaging relay unavailable in this environment. Please email ${siteConfig.personal.email} directly.`
      );
      return;
    }

    setIsSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: fields.name.trim(),
          from_email: fields.email.trim(),
          subject: fields.subject.trim(),
          message: fields.message.trim(),
          to_name: siteConfig.personal.name,
        },
        publicKey
      );
      setSent(true);
      setFields({ name: "", email: "", subject: "", message: "" });
      setErrors({});
      toast.success("Message dispatched.");
    } catch {
      toast.error(
        `Could not transmit via relay. Please email ${siteConfig.personal.email} directly.`
      );
    } finally {
      setIsSending(false);
    }
  }

  const inputBaseClass =
    "min-h-[48px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div className="border-b border-slate-200 pb-4">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
          Direct Dispatch
        </p>
        <h2
          id="contact-form-heading"
          className="mt-1 text-xl font-semibold tracking-tight text-slate-900"
        >
          Send a Message
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Messages arrive straight in my inbox. Typical response time is within 24 hours.
        </p>
      </div>

      {sent ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">Message Sent</p>
            <p className="mt-0.5 text-xs text-emerald-800">
              Thank you for writing. Your note has been delivered to {siteConfig.personal.email}.
            </p>
          </div>
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        aria-labelledby="contact-form-heading"
        noValidate
        className="mt-6 space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Full Name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              required
              value={fields.name}
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Your name"
              className={cn(
                inputBaseClass,
                errors.name
                  ? "border-red-500 focus:border-red-600"
                  : "border-slate-300 focus:border-blue-600"
              )}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Email Address <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              ref={emailRef}
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              required
              value={fields.email}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="you@domain.com"
              className={cn(
                inputBaseClass,
                errors.email
                  ? "border-red-500 focus:border-red-600"
                  : "border-slate-300 focus:border-blue-600"
              )}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-xs font-semibold text-slate-800"
          >
            Subject <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            ref={subjectRef}
            id="contact-subject"
            name="subject"
            type="text"
            enterKeyHint="next"
            required
            value={fields.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            onBlur={() => handleBlur("subject")}
            aria-invalid={errors.subject ? "true" : undefined}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            placeholder="Research collaboration, engineering inquiry, or advisory"
            className={cn(
              inputBaseClass,
              errors.subject
                ? "border-red-500 focus:border-red-600"
                : "border-slate-300 focus:border-blue-600"
            )}
          />
          {errors.subject ? (
            <p
              id="contact-subject-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.subject}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-semibold text-slate-800"
          >
            Message <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            rows={4}
            required
            minLength={10}
            value={fields.message}
            onChange={(e) => handleChange("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Write your message clearly..."
            className={cn(
              "w-full rounded-lg border bg-white px-3.5 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
              errors.message
                ? "border-red-500 focus:border-red-600"
                : "border-slate-300 focus:border-blue-600"
            )}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          ) : null}
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={isSending}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{isSending ? "Sending..." : "Send Message"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
