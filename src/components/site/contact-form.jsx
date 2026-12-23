"use client";

import { useState } from "react";

import emailjs from "@emailjs/browser";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

export default function ContactForm({ contactEmail, note }) {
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
        message: "The form is offline. Use the Email link instead.",
      });
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !message) {
      setStatus({ tone: "warning", message: "Please enter your name and a message." });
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
          // Keep both the original portfolio template keys and the newer aliases.
          name, email, message,
          from_name: name,
          from_email: email,
          reply_to: email,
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
    } catch {
      setStatus({
        tone: "error",
        message: "Your message could not be sent. Please use the Email link instead.",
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

      <label className="contact-field contact-field--message">
        <span>Message</span>
        <textarea
          name="message"
          onChange={handleChange}
          placeholder="What would you like to build or improve?"
          required
          rows="4"
          value={form.message}
        />
      </label>

      <div className="contact-form__footer">
        <button
          className="button button--primary button--submit"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Sending..." : "Send message"}
        </button>

        <p
          aria-live="polite"
          className={`form-status ${status.message ? `form-status--${status.tone}` : ""}`}
        >
          {status.message || (isConfigured ? note : "Form offline. Please email me directly.")}
        </p>
      </div>
    </form>
  );
}
