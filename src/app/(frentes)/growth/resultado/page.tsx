import type { Metadata } from "next";
import { ResultView } from "@/components/growth/ResultView";
import { getSettings } from "@/lib/data";
import { readResult } from "@/lib/result";
import "../growth.css";

export const metadata: Metadata = { title: "Sua análise estratégica", alternates: { canonical: "/growth" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function GrowthResultPage() {
  const [data, settings] = await Promise.all([readResult("growth"), getSettings()]);
  return (
    <div className="gr gr-res">
      <ResultView data={data} whatsapp={settings.whatsapp} />
    </div>
  );
}
