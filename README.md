# Personal Audit

Personal Audit is a financial tracking web application built with [Next.js](https://nextjs.org), supporting multiple languages (including English and Persian), responsive design, and modern UI components. It allows you to manage your transactions, categorize them, and view your financial history in a user-friendly interface.

## Features

- Add, edit, and delete transactions
- Categorize and filter your financial records
- Responsive and mobile-friendly design
- Multi-language support (en, fa)
- Modern UI with animations and accessibility

## Live Demo

Try the app online: [https://personal-audit.vercel.app/](https://personal-audit.vercel.app/)

## Getting Started

### 1. Install Dependencies

Use your preferred package manager:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### 3. Build for Production

To build the app for production:

```bash
npm run build
npm start
```

### 4. Environment Variables

If you need to configure environment variables, create a `.env.local` file in the root directory. (See Next.js documentation for more details.)

## Project Structure

- `src/app/` - Main application pages and layout
- `src/components/` - Shared UI and custom components
- `src/types/` - TypeScript types
- `src/locales/` - Localization files (en, fa)
- `public/` - Static assets

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
