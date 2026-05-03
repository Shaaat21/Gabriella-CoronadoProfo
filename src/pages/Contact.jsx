import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  message: "",
  honey: "",
};

const contactEmail = "Gabriellacoronado4@gmail.com";
const contactEndpoint = import.meta.env.VITE_CONTACT_API_URL ||
  (import.meta.env.DEV ? "/api/contact" : "");

function sanitizePlainText(value) {
  return value.replace(/[<>]/g, "").trim();
}

function buildMailtoUrl(values) {
  const subject = `Portfolio contact from ${values.name}`;
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    "",
    values.message,
  ].join("\n");

  return `mailto:${contactEmail}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

async function readJsonResponse(response) {
  const text = await response.text();

  if (!text) {
    return {};
  }

  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverMessage, setServerMessage] = useState("");

  function validate(values) {
    const nextErrors = {};

    if (!values.name) {
      nextErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (values.message.length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const safeValues = {
      name: sanitizePlainText(form.name),
      email: sanitizePlainText(form.email),
      message: sanitizePlainText(form.message),
      honey: sanitizePlainText(form.honey),
    };
    const validationErrors = validate(safeValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      setServerMessage("");
      return;
    }

    setErrors({});
    setStatus("sending");
    setServerMessage("");

    try {
      if (!contactEndpoint) {
        window.location.href = buildMailtoUrl(safeValues);
        setForm(initialForm);
        setStatus("success");
        setServerMessage("Your email app is opening with the message ready.");
        return;
      }

      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(safeValues),
      });

      const result = await readJsonResponse(response);

      if (!response.ok) {
        throw new Error(
          result.error ||
            `Email server returned ${response.status}. Make sure the Node server is running and SMTP is configured.`,
        );
      }

      setForm(initialForm);
      setStatus("success");
      setServerMessage("Message sent. Thank you for reaching out.");
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof Error
          ? error.message
          : "Message could not be sent right now.",
      );
    }
  }

  return (
    <section className="contact-page" aria-label="Contact">
      <div className="contact-intro">
        <p className="eyebrow">Contact</p>
        <h1>Get in touch</h1>
        <p>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </p>
        <p>
          <a href="tel:+17047712563">(704)-771-2563</a>
        </p>
      </div>

      <form
        className="contact-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="honey"
          className="hidden-field"
          tabIndex={-1}
          autoComplete="off"
          value={form.honey}
          onChange={handleChange}
        />

        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          autoComplete="name"
          required
        />
        {errors.name ? <p className="field-error">{errors.name}</p> : null}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />
        {errors.email ? <p className="field-error">{errors.email}</p> : null}

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows="6"
          required
        />
        {errors.message ? <p className="field-error">{errors.message}</p> : null}

        {serverMessage ? (
          <p className={`form-status ${status}`}>{serverMessage}</p>
        ) : null}

        <button
          className="btn primary full"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
      </form>
    </section>
  );
}

export default Contact;
