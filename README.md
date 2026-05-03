# Gaby Portfolio

React/Vite portfolio with a Node.js contact endpoint powered by Nodemailer.

## Setup

Install dependencies:

```bash
npm install
```

Copy `.env.example` to `.env`.

`CONTACT_TO_EMAIL` is the inbox that receives messages from the contact form:

```bash
CONTACT_TO_EMAIL=Gabriellacoronado4@gmail.com
```

The server also needs an outgoing SMTP account to deliver those messages to that inbox:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-gmail-address@gmail.com
SMTP_PASS=your-google-app-password
CONTACT_FROM_EMAIL=your-gmail-address@gmail.com
```

For Gmail, `SMTP_PASS` should be a Google App Password, not the normal account password. This is still required even though you only want to receive emails, because the server has to deliver the contact-form message into your inbox.

If local testing fails with `self-signed certificate in certificate chain`, your machine or network is intercepting SMTP TLS. For local development only, add:

```bash
SMTP_TLS_REJECT_UNAUTHORIZED=false
```

## Development

Run the frontend and email server together:

```bash
npm run dev:full
```

Vite proxies `/api/contact` to the Node server during development.

## Production

Build the frontend and serve it with the Node server:

```bash
npm run build
npm start
```

## GitHub Pages

This site is configured to deploy from a GitHub repository named `Gabriella-CoronadoProfo`.

Expected Pages URL:

```bash
https://Shaaat21.github.io/Gabriella-CoronadoProfo/
```

GitHub Pages is static hosting, so it cannot run `server.js`. On Pages, the contact form opens a prefilled email draft instead of posting to `/api/contact`.

To publish:

1. Create a public GitHub repository named `Gabriella-CoronadoProfo`.
2. Push this project to the repository's `main` branch.
3. In the repository, go to Settings > Pages and set Source to GitHub Actions.
4. The `Deploy GitHub Pages` workflow will build and publish the site.
