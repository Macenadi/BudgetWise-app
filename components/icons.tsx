import { ReactNode } from 'react';

export function ArrowUpIcon() {
  return <span aria-hidden="true">↗</span>;
}

export function ArrowDownIcon() {
  return <span aria-hidden="true">↘</span>;
}

export function WalletIcon() {
  return <span aria-hidden="true">◫</span>;
}

export function CategoryEmoji({ category }: { category: string }): ReactNode {
  const map: Record<string, string> = {
    Housing: '🏠',
    Food: '🍽️',
    Transport: '🚗',
    Salary: '💵',
    Shopping: '🛍️',
    Health: '💪',
    Entertainment: '🎬',
    Utilities: '⚡',
    Other: '📌',
  };

  return <span aria-hidden="true">{map[category] ?? '•'}</span>;
}
