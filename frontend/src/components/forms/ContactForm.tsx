"use client";

import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Loader2, Mail, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import styles from "./ContactForm.module.css";

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const configured = Boolean(serviceId && templateId && publicKey);
const emptyForm = { name: "", email: "", subject: "", message: "" };
type Field = keyof typeof emptyForm;
type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm({ email = "kyeremehcosmos938@gmail.com" }: { email?: string }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const sending = useRef(false);
  const prefix = useId();

  function change(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.currentTarget.name as Field;
    const value = event.currentTarget.value;
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = {
      name: values.name.trim(), email: values.email.trim(),
      subject: values.subject.trim(), message: values.message.trim(),
    };
    const nextErrors: Partial<Record<Field, string>> = {};
    if (data.name.length < 2 || data.name.length > 100) nextErrors.name = "Please enter a name between 2 and 100 characters.";
    if (!data.email || data.email.length > 254) nextErrors.email = "Please enter your email address.";
    if (data.subject.length < 3 || data.subject.length > 160) nextErrors.subject = "Please enter a subject between 3 and 160 characters.";
    if (data.message.length < 10 || data.message.length > 5000) nextErrors.message = "Please write a message between 10 and 5,000 characters.";
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      setStatus("error");
      setFeedback("Please check the highlighted fields before sending.");
      (form.elements.namedItem(firstError) as HTMLInputElement | HTMLTextAreaElement | null)?.focus();
      return;
    }
    const honeypot = new FormData(form).get("website");
    if (honeypot || !serviceId || !templateId || !publicKey) {
      setStatus("error");
      setFeedback("Your message could not be sent. Please use the email link below.");
      return;
    }
    sending.current = true;
    setStatus("loading");
    setFeedback("Sending your message…");
    try {
      const result = await emailjs.send(serviceId, templateId, {
        from_name: data.name, from_email: data.email,
        subject: data.subject, message: data.message, to_name: "Cosmos Kyeremeh",
      }, { publicKey, limitRate: { id: "portfolio-contact", throttle: 10000 } });
      if (result.status !== 200) throw new Error("Delivery was not confirmed");
      setValues(emptyForm);
      setStatus("success");
      setFeedback("Your message has been sent. Thank you for getting in touch.");
    } catch {
      setStatus("error");
      setFeedback("Your message could not be sent. Your text is still here. Please try again or email me directly.");
    } finally {
      sending.current = false;
    }
  }

  if (!configured) return (
    <div className={styles.unavailable}>
      <span className={styles.mailIcon}><Mail size={26} aria-hidden="true" /></span>
      <h2>Let’s start a conversation.</h2>
      <p>The form is currently unavailable. Email me directly with a question, an idea, or an opportunity.</p>
      <a href={`mailto:${email}`} className={styles.emailLink}>{email}</a>
      <p className={styles.note}>A short introduction and a little context are a great place to start.</p>
    </div>
  );

  return (
    <form className={styles.form} onSubmit={submit} aria-busy={status === "loading"}>
      <div className={styles.heading}><h2>Send a note</h2><p>All fields are required.</p></div>
      <fieldset className={styles.fields} disabled={status === "loading"}>
        <legend className={styles.srOnly}>Your contact details and message</legend>
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor={`${prefix}-name`}>Your name</label>
            <input id={`${prefix}-name`} name="name" autoComplete="name" required minLength={2} maxLength={100} value={values.name} onChange={change} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${prefix}-name-error` : undefined} placeholder="How should I address you?" />
            {errors.name && <p id={`${prefix}-name-error`} className={styles.fieldError}>{errors.name}</p>}
          </div>
          <div className={styles.field}>
            <label htmlFor={`${prefix}-email`}>Email address</label>
            <input id={`${prefix}-email`} name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={change} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${prefix}-email-error` : undefined} placeholder="you@example.com" />
            {errors.email && <p id={`${prefix}-email-error`} className={styles.fieldError}>{errors.email}</p>}
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor={`${prefix}-subject`}>What’s this about?</label>
          <input id={`${prefix}-subject`} name="subject" required minLength={3} maxLength={160} value={values.subject} onChange={change} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? `${prefix}-subject-error` : undefined} placeholder="An opportunity, a project, or a hello" />
          {errors.subject && <p id={`${prefix}-subject-error`} className={styles.fieldError}>{errors.subject}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor={`${prefix}-message`}>Your message</label>
          <textarea id={`${prefix}-message`} name="message" required minLength={10} maxLength={5000} rows={6} value={values.message} onChange={change} aria-invalid={Boolean(errors.message)} aria-describedby={`${prefix}-message-help${errors.message ? ` ${prefix}-message-error` : ""}`} placeholder="A little context goes a long way…" />
          <p id={`${prefix}-message-help`} className={styles.note}>10–5,000 characters.</p>
          {errors.message && <p id={`${prefix}-message-error`} className={styles.fieldError}>{errors.message}</p>}
        </div>
        <div className={styles.honeypot} aria-hidden="true"><label htmlFor={`${prefix}-website`}>Leave this field empty</label><input id={`${prefix}-website`} name="website" tabIndex={-1} autoComplete="off" /></div>
        <button type="submit" className={styles.submit} disabled={status === "loading"}>{status === "loading" ? <Loader2 size={18} className={styles.spinner} aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}{status === "loading" ? "Sending…" : "Send message"}</button>
      </fieldset>
      <p role="status" aria-live="polite" aria-atomic="true" className={`${styles.feedback} ${status === "error" ? styles.error : status === "success" ? styles.success : ""}`}>{feedback}</p>
      <p className={styles.direct}>Prefer email? <a href={`mailto:${email}`}>{email}</a></p>
    </form>
  );
}
