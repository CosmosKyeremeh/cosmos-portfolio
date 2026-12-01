import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { size?: number };

export function Github({ size = 20, ...props }: Props) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.7c0-1 .1-1.5-.5-2.1 3.3-.4 6.5-1.6 6.5-7A5.5 5.5 0 0 0 19.5 5c.2-1 .2-2-.2-3 0 0-1.2-.4-4 1.5a14 14 0 0 0-7 0C5.5 1.6 4.3 2 4.3 2a6 6 0 0 0-.2 3A5.5 5.5 0 0 0 3 9.2c0 5.4 3.2 6.6 6.5 7-.6.6-.6 1.2-.5 2.1V22" /></svg>;
}

export function Linkedin({ size = 20, ...props }: Props) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7M11 17v-7M11 13a3 3 0 0 1 6 0v4" /><circle cx="7" cy="7" r=".6" fill="currentColor" stroke="none" /></svg>;
}
