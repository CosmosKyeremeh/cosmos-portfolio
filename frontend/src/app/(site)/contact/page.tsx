import { Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/forms/ContactForm";
import { getProfile } from "@/lib/public-content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Contact", "Get in touch with Cosmos Kyeremeh to discuss a project, software engineering opportunity, or a thoughtful digital experience.", "/contact");
export default async function ContactPage() {
  const profile = await getProfile();
  return <><PageHeader eyebrow="Good things start with a conversation" title="What are you" accent="thinking about?" description="A product idea, an engineering opportunity, or something you’re curious about. I’d be glad to hear from you." /><section className="container section contact-layout"><div className="contact-details"><p className="eyebrow">Find me here</p><a className="contact-email" href={`mailto:${profile.email}`}><Mail size={21} /><span>{profile.email}</span></a><p className="muted contact-location"><MapPin size={17} />{profile.location}</p><div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={21} /><span>GitHub<small>Explore the code</small></span></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={21} /><span>LinkedIn<small>Connect with me</small></span></a></div><div className="contact-aside"><p>No perfect pitch needed.</p><span>A little context about what you have in mind is a great place to start.</span></div></div><div className="contact-form-panel"><h2>Leave a note.</h2><ContactForm email={profile.email} /></div></section></>;
}
