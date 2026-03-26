'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFinance } from '@/components/finance-context';
import { categories } from '@/lib/data';
import { Category, TransactionType } from '@/lib/types';

export default function AddPage() {
  const router = useRouter();
  const { addTransaction } = useFinance();
  const [type, setType] = useState<TransactionType>('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Housing');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !amount) return;

    addTransaction({
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date,
      note: note.trim(),
    });

    router.push('/');
  }

  return (
    <section className="form-page">
      <div className="title-block centered">
        <p className="eyebrow">New Entry</p>
        <h1>Add Transaction</h1>
        <p className="subtitle">Capture income and expenses with a clean, simple flow.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="segmented-control">
          <button
            type="button"
            className={type === 'expense' ? 'segment active' : 'segment'}
            onClick={() => setType('expense')}
          >
            Expense
          </button>
          <button
            type="button"
            className={type === 'income' ? 'segment active' : 'segment'}
            onClick={() => setType('income')}
          >
            Income
          </button>
        </div>

        <label className="field">
          <span>Title</span>
          <input
            type="text"
            placeholder="Groceries, Salary, Rent..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Amount</span>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />
        </label>

        <div className="field-grid">
          <label className="field">
            <span>Category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value as Category)}>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Date</span>
            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
        </div>

        <label className="field">
          <span>Note (Optional)</span>
          <textarea
            rows={4}
            placeholder="What was this for?"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </label>

        <button type="submit" className="button-primary wide">
          + Add Transaction
        </button>
      </form>
    </section>
  );
}
