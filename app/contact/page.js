"use client";

import { useState } from "react";
import SectionTitle from "../../components/SectionTitle";

const link =
  "break-all underline underline-offset-4 hover:text-teal-700 dark:hover:text-teal-300";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "error", text: "Please fill in all fields." });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    setStatus({
      type: "success",
      text: "Thank you! Your message has been sent successfully.",
    });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section>
      <SectionTitle title="Contact" />

      <dl className="mb-12 grid grid-cols-1 gap-y-2 text-base sm:grid-cols-[7rem_1fr] sm:gap-y-3 sm:text-lg">
        <dt className="text-slate-500 dark:text-slate-400">Email</dt>
        <dd className="mb-2 sm:mb-0">
          <a className={link} href="mailto:chrisroland.santia@hcdc.edu.ph">
            chrisroland.santia@hcdc.edu.ph
          </a>
        </dd>
        <dt className="text-slate-500 dark:text-slate-400">GitHub</dt>
        <dd className="mb-2 sm:mb-0">
          <a
            className={link}
            href="https://github.com/chrisrolandsantia"
            target="_blank"
            rel="noreferrer"
          >
            github.com/chrisrolandsantia
          </a>
        </dd>
        <dt className="text-slate-500 dark:text-slate-400">Location</dt>
        <dd>Davao City, Philippines</dd>
      </dl>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-xl space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <h3 className="text-xl font-bold">Send a Message</h3>

        {status.text && (
          <p
            className={
              "rounded-lg p-3 text-sm font-medium " +
              (status.type === "error"
                ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                : "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300")
            }
          >
            {status.text}
          </p>
        )}

        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-medium">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 sm:w-auto"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}