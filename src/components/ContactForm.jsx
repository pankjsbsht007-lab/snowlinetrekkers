import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Send, CheckCircle2 } from "lucide-react";
import { treks } from "../data/treks";

const initialState = {
  name: "",
  email: "",
  phone: "",
  trek: "",
  date: "",
  message: "",
};

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("trek") || "";

  const [form, setForm] = useState({ ...initialState, trek: preselected });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email))
  next.email = "Please enter a valid email.";
    if (!form.phone.trim() || form.phone.trim().length < 7)
      next.phone = "Please enter a valid phone number.";
    return next;
  };



const handleSubmit = async (e) => {
  e.preventDefault();

  const next = validate();
  setErrors(next);

  if (Object.keys(next).length > 0) return;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "22d10c5d-76dc-43e2-abfb-81eca83f0713",

        subject: "New Enquiry - Snowline Trekkers",
        from_name: "Snowline Trekkers Website",

        name: form.name,
        email: form.email,
        phone: form.phone,
        trek: form.trek,
        date: form.date,
        message: form.message,
      }),
    });

    const result = await response.json();

    if (result.success) {
      setSubmitted(true);
    } else {
      setErrors({
        submit:
          "Something went wrong. Please try again or WhatsApp us directly.",
      });
    }
  } catch (error) {
    setErrors({
      submit:
        "Something went wrong. Please try again or WhatsApp us directly.",
    });
  }
};

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Name" required error={errors.name}>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={inputClass(errors.name)}
          />
        </Field>
        <Field label="Email" required error={errors.email}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={inputClass(errors.email)}
          />
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Phone Number" required error={errors.phone}>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className={inputClass(errors.phone)}
          />
        </Field>
        <Field label="Trek of Interest">
          <select
            name="trek"
            value={form.trek}
            onChange={handleChange}
            className={inputClass()}
          >
            <option value="">Select a trek</option>
            {treks.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Preferred Travel Date">
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className={inputClass()}
        />
      </Field>

      <Field label="Leave any message (if you want)">
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          className={inputClass()}
        />
      </Field>
      {errors.submit && (
  <p className="text-sm text-red-600">{errors.submit}</p>
)}

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-navy-800 text-white font-semibold px-8 py-3.5 transition-colors"
      >
        Send Enquiry
        <Send size={16} />
      </button>
    </form>
  );
}

function Field({ label, required, error, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-navy-800">
        {label} {required && <span className="text-blue-500">*</span>}
      </span>
      <div className="mt-2">{children}</div>
      {error && <span className="text-xs text-red-600 mt-1 block">{error}</span>}
    </label>
  );
}

function inputClass(error) {
  return `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-shadow ${
    error ? "border-red-400" : "border-blue-100"
  }`;
}
