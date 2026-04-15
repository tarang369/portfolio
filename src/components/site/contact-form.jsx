"use client";

import { useState } from "react";

import emailjs from "@emailjs/browser";

const initialForm = {
  name: "",
  email: "",
  company: "",
  message: "",
};

export default function ContactForm({ contactEmail }) {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({
    tone: "idle",
    message: "",
  });

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();
  const isConfigured = Boolean(serviceId && templateId && publicKey);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isConfigured) {
      setStatus({
        tone: "warning",
        message: `EmailJS is not configured yet. Reach me directly at ${contactEmail}.`,
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({
      tone: "idle",
      message: "",
    });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          company: form.company,
          message: form.message,
          reply_to: form.email,
          to_email: contactEmail,
        },
        {
          publicKey,
        }
      );

      setForm(initialForm);
      setStatus({
        tone: "success",
        message: "Message sent. I'll get back to you soon.",
      });
    } catch (error) {
      console.error(error);
      setStatus({
        tone: "error",
        message: `The form could not send right now. Email me directly at ${contactEmail}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="contact-field">
        <span>Name</span>
        <input
          autoComplete="name"
          name="name"
          onChange={handleChange}
          placeholder="Your name"
          required
          type="text"
          value={form.name}
        />
      </label>

      <label className="contact-field">
        <span>Email</span>
        <input
          autoComplete="email"
          name="email"
          onChange={handleChange}
          placeholder="your@email.com"
          required
          type="email"
          value={form.email}
        />
      </label>

      <label className="contact-field">
        <span>Company</span>
        <input
          autoComplete="organization"
          name="company"
          onChange={handleChange}
          placeholder="Company or project name"
          type="text"
          value={form.company}
        />
      </label>

      <label className="contact-field contact-field--message">
        <span>What are you building?</span>
        <textarea
          name="message"
          onChange={handleChange}
          placeholder="Tell me what needs clarity, speed, or stronger execution."
          required
          rows="6"
          value={form.message}
        />
      </label>

      <div className="contact-form__footer">
        <button
          className="button button--primary button--submit"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Sending..." : "Send Inquiry"}
        </button>

        <p
          aria-live="polite"
          className={`form-status ${status.message ? `form-status--${status.tone}` : ""}`}
        >
          {status.message || "Best for new products, premium redesigns, and fast-moving teams."}
        </p>
      </div>
    </form>
  );
}
