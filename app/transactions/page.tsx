'use client';

import { useMemo, useState } from 'react';
import { useFinance } from '@/components/finance-context';
import { CategoryEmoji } from '@/components/icons';
import { formatCurrency } from '@/lib/utils';

export default function TransactionsPage() {
  const { sortedTransactions } = useFinance();
  const [query, setQuery] = useState('');

  const filteredTransactions = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return sortedTransactions;

    return sortedTransactions.filter((item) =>
      [item.title, item.category, item.note ?? ''].some((field) =>
        field.toLowerCase().includes(value),
      ),
    );
  }, [query, sortedTransactions]);

  return (
    <section className="stack-lg">
      <div className="title-block">
        <p className="eyebrow">Records</p>
        <h1>Transactions</h1>
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          placeholder="Search merchant or category..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="stack-md">
        {filteredTransactions.map((transaction) => (
          <article key={transaction.id} className="transaction-card">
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
                {transaction.note ? <p className="transaction-note">{transaction.note}</p> : null}
              </div>
            </div>
            <p className={transaction.type === 'income' ? 'amount positive' : 'amount negative'}>
              {transaction.type === 'income' ? '+' : '-'}
              {formatCurrency(transaction.amount)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
