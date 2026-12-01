import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import CursorHint from "@/components/interaction/CursorHint";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <><Navigation /><main id="main-content" tabIndex={-1}>{children}</main><Footer /><CursorHint /></>;
}
