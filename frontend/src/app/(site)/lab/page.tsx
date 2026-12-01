import PageHeader from "@/components/ui/PageHeader";
import LabExperiments from "@/components/interaction/LabExperiments";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Lab", "Interactive explorations of perspective, spring physics, and accessible interfaces by Cosmos Kyeremeh.", "/lab");
export default function LabPage() {
  return <><PageHeader eyebrow="The experimental corner" title="A little curiosity." accent="A lot of possibility." description="A place to take interfaces apart, play with the details, and see what happens. Go on — try something." /><section className="container section lab-page" aria-label="Interactive experiments"><LabExperiments /></section></>;
}
