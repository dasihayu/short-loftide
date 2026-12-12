import { getHomeBioPage } from "@/lib/data/bio-repository";
import { BioPageShell } from "@/components/bio/bio-page-shell";

export default async function HomePage() {
  const data = await getHomeBioPage();
  return <BioPageShell data={data} isHome />;
}
