'use client';

import { useFinance } from '@/components/finance-context';
import { formatCurrency } from '@/lib/utils';

const chartColors = ['#0b7a78', '#c46f3a', '#536f70', '#7bd9dd', '#8d66da'];

export default function AnalysisPage() {
  const { categoryTotals, summary } = useFinance();

  let start = 0;
  const segments = categoryTotals.map((item, index) => {
    const end = start + item.percentage;
    const segment = `${chartColors[index % chartColors.length]} ${start}% ${end}%`;
    start = end;
    return segment;
  });

  return (
    <section className="stack-lg">
      <div className="section-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Analysis</h1>
        </div>
        <div className="select-pill">This month</div>
      </div>

      <section className="analysis-hero panel slim">
        <div
          className="donut-ring large"
          style={{
            background: `conic-gradient(${segments.join(', ') || '#dce9e8 0% 100%'})`,
          }}
        >
          <div className="donut-center large">
            <span>Total spent</span>
            <strong>{formatCurrency(summary.expenses)}</strong>
          </div>
        </div>
      </section>

      <section className="stack-md">
        <h3>Spending by Category</h3>
        {categoryTotals.map((item, index) => (
          <article key={item.category} className="category-card">
            <div>
              <p className="transaction-title">{item.category}</p>
              <p className="transaction-meta">{item.percentage.toFixed(0)}% of total</p>
            </div>
            <div className="category-amount">
              <strong>{formatCurrency(item.amount)}</strong>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${item.percentage}%`, backgroundColor: chartColors[index % chartColors.length] }}
                />
              </div>
            </div>
          </article>
        ))}
      </section>
    </section>
  );
}
