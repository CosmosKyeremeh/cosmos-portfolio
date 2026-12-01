import type { ReactNode } from "react";

export default function PageHeader({ eyebrow, title, accent, description, children }: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-header container">
      <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
      <h1>{title}{accent && <><br /><em>{accent}</em></>}</h1>
      <p className="page-description">{description}</p>
      {children}
    </header>
  );
}
