import Link from "next/link";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import { getProfile } from "@/lib/public-content";
import { navigation } from "@/lib/site";

export default async function Footer() {
  const profile = await getProfile();
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-top">
        <div><p className="eyebrow">Have something in mind?</p><Link href="/contact" className="footer-invitation">Let’s build<br /><em>something thoughtful.</em></Link></div>
        <a className="footer-email" href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
      <div className="footer-bottom">
        <Link className="wordmark" href="/" aria-label="Cosmos Kyeremeh, home">cosmos<span>.</span></Link>
        <p>Made with intention. Based in Ghana.</p>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Cosmos on GitHub"><Github size={19} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Cosmos on LinkedIn"><Linkedin size={19} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email Cosmos"><Mail size={19} /></a>
          <Link href="/resume" className="text-link">Résumé</Link>
        </div>
      </div>
      <div className="footer-meta"><small>© {new Date().getFullYear()} Cosmos Kyeremeh</small><nav aria-label="Footer">{navigation.slice(1).map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav><a href="#top">Back to top</a></div>
    </div>
  </footer>;
}
