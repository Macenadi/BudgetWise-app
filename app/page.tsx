'use client';

import Link from 'next/link';
import { useFinance } from '@/components/finance-context';
import { ArrowDownIcon, ArrowUpIcon, CategoryEmoji, WalletIcon } from '@/components/icons';
import { formatCurrency } from '@/lib/utils';

export default function OverviewPage() {
  const { summary, sortedTransactions, categoryTotals } = useFinance();
  const recent = sortedTransactions.slice(0, 4);
  const totalExpenses = summary.expenses || 1;

  return (
    <section className="stack-lg">
      <div className="section-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Budget Overview</h1>
        </div>
        <div className="select-pill">All time</div>
      </div>

      <div className="cards-grid three">
        <article className="summary-card">
          <div className="card-row">
            <p className="muted">Total Balance</p>
            <span className="summary-icon"><WalletIcon /></span>
          </div>
          <h2>{formatCurrency(summary.balance)}</h2>
          <p className="muted">All time</p>
        </article>

        <article className="summary-card">
          <div className="card-row">
            <p className="muted">Income</p>
            <span className="summary-icon positive"><ArrowUpIcon /></span>
          </div>
          <h2 className="positive">+{formatCurrency(summary.income)}</h2>
          <p className="muted">All time</p>
        </article>

        <article className="summary-card">
          <div className="card-row">
            <p className="muted">Expenses</p>
            <span className="summary-icon negative"><ArrowDownIcon /></span>
          </div>
          <h2 className="negative">-{formatCurrency(summary.expenses)}</h2>
          <p className="muted">All time</p>
        </article>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-header">
            <h3>Recent Transactions</h3>
            <Link href="/add" className="button-primary">
              + Add Transaction
            </Link>
          </div>

          <div className="transaction-list">
            {recent.map((transaction) => (
              <div key={transaction.id} className="transaction-row">
                <div className="transaction-main">
                  <div className="icon-badge">{CategoryEmoji({ category: transaction.category })}</div>
                  <div>
                    <p className="transaction-title">{transaction.title}</p>
                    <p className="transaction-meta">
                      {transaction.category} · {new Date(transaction.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <p className={transaction.type === 'income' ? 'amount positive' : 'amount negative'}>
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h3>Expense Breakdown</h3>
            <Link href="/analysis" className="text-link">
              View details
            </Link>
          </div>

          <div className="breakdown-wrap">
            <div className="donut-chart">
              <div
                className="donut-ring"
                style={{
                  background: `conic-gradient(
                    #228c84 0% ${categoryTotals[0] ? (categoryTotals[0].amount / totalExpenses) * 100 : 0}%,
                    #e76f51 ${categoryTotals[0] ? (categoryTotals[0].amount / totalExpenses) * 100 : 0}% ${categoryTotals[1] ? ((categoryTotals[0]?.amount ?? 0) + (categoryTotals[1]?.amount ?? 0)) / totalExpenses * 100 : 0}%,
                    #f2c230 ${categoryTotals[1] ? ((categoryTotals[0]?.amount ?? 0) + (categoryTotals[1]?.amount ?? 0)) / totalExpenses * 100 : 0}% ${categoryTotals[2] ? ((categoryTotals[0]?.amount ?? 0) + (categoryTotals[1]?.amount ?? 0) + (categoryTotals[2]?.amount ?? 0)) / totalExpenses * 100 : 0}%,
                    #7c5ac7 ${categoryTotals[2] ? ((categoryTotals[0]?.amount ?? 0) + (categoryTotals[1]?.amount ?? 0) + (categoryTotals[2]?.amount ?? 0)) / totalExpenses * 100 : 0}% 100%)`,
                }}
              >
                <div className="donut-center">
                  <span>Total spent</span>
                  <strong>{formatCurrency(summary.expenses)}</strong>
                </div>
              </div>
            </div>

            <div className="mini-list">
              {categoryTotals.slice(0, 4).map((item) => (
                <div key={item.category} className="mini-list-row">
                  <span>{item.category}</span>
                  <strong>{formatCurrency(item.amount)}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
