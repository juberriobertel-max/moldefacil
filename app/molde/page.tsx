import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { moldes } from "@/lib/moldes";

export const metadata: Metadata = {
  title: "Moldes de costura PDF gratis a medida | MoldeFácil",
  description: "Elige un vestido, blusa, pantalón, falda o conjunto y abre el patrón listo para adaptar a tus medidas.",
  alternates: { canonical: "/molde" },
};

export default function MoldesPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl px-5 py-12">
        <h1 className="text-4xl font-extrabold">Moldes de costura PDF a medida</h1>
        <p className="mt-3 max-w-prose">Elige un diseño, revisa la tela sugerida y abre el generador con el molde listo para adaptar a tus medidas.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {moldes.map(({ preset, slug }) => (
            <li key={slug} className="rounded-2xl border border-slate-200 bg-white p-5">
              <Link href={`/molde/${slug}`} className="text-lg font-bold text-rose-800 underline-offset-4 hover:underline">
                {preset.name}
              </Link>
              <p className="mt-2">{preset.shortTag.replaceAll(" • ", ", ")}</p>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
