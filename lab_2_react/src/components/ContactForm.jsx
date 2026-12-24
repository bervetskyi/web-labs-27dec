import { useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/xppronaj";

function ContactForm({ onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(event) {
    setStatus("");

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) {
      event.preventDefault();
      setStatus("Заповніть усі поля!");
      return;
    }

    if (!form.email.includes("@")) {
      event.preventDefault();
      setStatus("Некоректний email!");
      return;
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-800">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-blue-700 dark:text-blue-400">Зворотний зв'язок</h2>
          <button
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            Закрити
          </button>
        </div>

        <form action={FORMSPREE_URL} method="POST" onSubmit={handleSubmit} noValidate className="space-y-3">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ім'я"
            className="w-full rounded-lg border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-700"
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full rounded-lg border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-700"
          />
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="Телефон"
            className="w-full rounded-lg border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-700"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Повідомлення"
            rows="3"
            className="w-full rounded-lg border border-slate-300 p-2 dark:border-slate-600 dark:bg-slate-700"
          />

          {status && (
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{status}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 p-2 font-bold text-white transition hover:bg-blue-700"
          >
            Надіслати
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;