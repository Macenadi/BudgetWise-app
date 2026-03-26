import './globals.css';
import { FinanceProvider } from '@/components/finance-context';
import { AppShell } from '@/components/layout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BudgetWise',
  description: 'Personal finance dashboard app for tracking income and expenses.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <FinanceProvider>
          <AppShell>{children}</AppShell>
        </FinanceProvider>
      </body>
    </html>
  );
}
