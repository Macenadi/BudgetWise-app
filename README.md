# BudgetWise

BudgetWise is a responsive personal finance dashboard built with Next.js for deployment on GitHub and Vercel.

## Features
- Overview dashboard with balance, income, and expenses
- Add transaction form
- Transactions search page
- Analysis page with expense breakdown
- LocalStorage persistence so data stays after refresh
- Responsive layout inspired by your uploaded designs

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: Next.js.
4. Deploy.

## Notes
- Data is stored in the browser using LocalStorage.
- No backend is required for the first version.
- Later, you can replace LocalStorage with Supabase or Firebase.
