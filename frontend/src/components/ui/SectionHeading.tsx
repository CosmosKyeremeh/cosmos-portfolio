import Link from "next/link";

export default function SectionHeading({ label, title, link }: {
  label: string;
  title: string;
  link?: { href: string; text: string };
}) {
  return <div className="section-heading-row">
    <div><p className="eyebrow">{label}</p><h2 className="section-title">{title}</h2></div>
    {link && <Link className="text-link" href={link.href}>{link.text}</Link>}
  </div>;
}
