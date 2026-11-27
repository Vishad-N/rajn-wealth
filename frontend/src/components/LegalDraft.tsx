import type { ReactNode } from 'react';

export default function LegalDraft({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="page page-narrow prose">
      <h1 className="h-l">{title}</h1>
      <p className="draft">Draft for review. This text has not been checked by a lawyer.</p>
      {children}
    </article>
  );
}
