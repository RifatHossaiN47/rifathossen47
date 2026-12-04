"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Check, Send } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/lib/portfolio-data";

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

  return (
    <div className="border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="border-b border-neutral-200 pb-4">
        <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
          DIRECT DISPATCH
        </p>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-black">
          Send a Message
        </h2>
      </div>

      {sent ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-start gap-3 border border-black bg-[#FAFAFA] p-4 font-mono text-xs text-black"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold uppercase tracking-wider">Message Sent</p>
            <p className="mt-1 text-neutral-600">
              Thank you for writing. Your note has been delivered to {siteConfig.personal.email}.
            </p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block font-mono text-xs tracking-wider text-black uppercase"
            >
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={fields.name}
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Your name"
              className="min-h-[48px] w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
            />
            {errors.name ? (
              <p id="contact-name-error" className="mt-1.5 font-mono text-xs text-black">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-mono text-xs tracking-wider text-black uppercase"
            >
              Email Address <span aria-hidden="true">*</span>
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
              required
              value={fields.email}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="you@domain.com"
              className="min-h-[48px] w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
            />
            {errors.email ? (
              <p id="contact-email-error" className="mt-1.5 font-mono text-xs text-black">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block font-mono text-xs tracking-wider text-black uppercase"
          >
            Subject <span aria-hidden="true">*</span>
          </label>
          <input
            ref={subjectRef}
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={fields.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            onBlur={() => handleBlur("subject")}
            aria-invalid={errors.subject ? "true" : undefined}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            placeholder="Research collaboration, engineering inquiry, or advisory"
            className="min-h-[48px] w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
          />
          {errors.subject ? (
            <p id="contact-subject-error" className="mt-1.5 font-mono text-xs text-black">
              {errors.subject}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block font-mono text-xs tracking-wider text-black uppercase"
          >
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            rows={5}
            required
            minLength={10}
            value={fields.message}
            onChange={(e) => handleChange("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Write your message clearly..."
            className="w-full border border-neutral-300 bg-white px-3.5 py-3 text-sm leading-relaxed text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
          />
          {errors.message ? (
            <p id="contact-message-error" className="mt-1.5 font-mono text-xs text-black">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={isSending}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 border border-black bg-black px-6 py-2.5 font-mono text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isSending ? "Sending..." : "Send Message"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
