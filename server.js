import "dotenv/config";
import express from "express";
import nodemailer from "nodemailer";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number(process.env.PORT || 3001);
const recipientEmail =
  process.env.CONTACT_TO_EMAIL || "Gabriellacoronado4@gmail.com";

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "dist")));

function sanitizePlainText(value = "") {
  return String(value).replace(/[<>]/g, "").trim();
}

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const missingSmtpVars = Object.entries({
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
  })
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missingSmtpVars.length > 0) {
    const error = new Error(
      `Receiving contact-form emails requires an outgoing SMTP account. Missing ${missingSmtpVars.join(
        ", ",
      )} in .env. Messages will be delivered to CONTACT_TO_EMAIL.`,
    );
    error.code = "SMTP_CONFIG_MISSING";
    throw error;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    tls: {
      rejectUnauthorized:
        process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== "false",
    },
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

app.post("/api/contact", async (request, response) => {
  const safeValues = {
    name: sanitizePlainText(request.body?.name),
    email: sanitizePlainText(request.body?.email),
    message: sanitizePlainText(request.body?.message),
    honey: sanitizePlainText(request.body?.honey),
  };

  if (safeValues.honey) {
    return response.json({ message: "Message sent." });
  }

  if (!safeValues.name) {
    return response.status(400).json({ error: "Please enter your name." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeValues.email)) {
    return response
      .status(400)
      .json({ error: "Please enter a valid email address." });
  }

  if (safeValues.message.length < 10) {
    return response
      .status(400)
      .json({ error: "Message must be at least 10 characters." });
  }

  try {
    const transporter = getTransporter();

    await transporter.sendMail({
      from: process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER,
      to: recipientEmail,
      replyTo: safeValues.email,
      subject: `Portfolio contact from ${safeValues.name}`,
      text: [
        `Name: ${safeValues.name}`,
        `Email: ${safeValues.email}`,
        "",
        safeValues.message,
      ].join("\n"),
    });

    return response.json({ message: "Message sent." });
  } catch (error) {
    console.error("Contact email failed:", error);

    if (error.code === "SMTP_CONFIG_MISSING") {
      return response.status(500).json({ error: error.message });
    }

    return response.status(500).json({
      error:
        "The message could not be sent right now. Please try again later.",
    });
  }
});

app.get(/^(?!\/api).*/, (request, response) => {
  response.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
