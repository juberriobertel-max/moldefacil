/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import { moldes } from "@/lib/moldes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return moldes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const molde = moldes.find((item) => item.slug === slug);
  if (!molde) return { title: "Molde no encontrado | MoldeFácil" };
  const title = `Molde de ${molde.preset.name} en PDF | MoldeFácil`;
  const description = `${molde.preset.shortTag.replaceAll(" • ", ", ")}. Genera tu patrón a medida y descárgalo gratis en PDF a escala real.`;
  return {
    title,
    description,
    alternates: { canonical: `/molde/${slug}` },
    openGraph: {
      title,
      description,
      url: `/molde/${slug}`,
      type: "website",
      images: [
        {
          url: molde.pinImage,
          width: 1000,
          height: 1500,
          alt: `Molde de ${molde.preset.name} en PDF escala 1:1`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [molde.pinImage],
    },
  };
}

export default async function MoldePage({ params }: Props) {
  const { slug } = await params;
  const molde = moldes.find((item) => item.slug === slug);
  if (!molde) notFound();
  const { preset, consejo, pinImage } = molde;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-12">
        <Link href="/molde" className="text-sm font-bold text-rose-800 underline">Todos los moldes</Link>
        <h1 className="mt-4 text-4xl font-extrabold">Molde de {preset.name}</h1>
        <p className="mt-4">{preset.shortTag.replaceAll(" • ", ", ")}</p>
        <Link href={`/?estilo=${preset.id}`} className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-rose-700 px-5 font-bold text-white">
          Abrir el molde a medida
        </Link>
        <figure className="mt-8">
          <img
            src={pinImage}
            alt={`Plano técnico 2D del molde de ${preset.name} en PDF escala 1:1`}
            width={1000}
            height={1500}
            className="mx-auto w-full max-w-sm rounded-2xl border border-slate-200 bg-white shadow-sm"
          />
        </figure>
        <div className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <section><h2 className="text-xl font-bold">Tela sugerida</h2><p className="mt-1">{preset.fabricTip}.</p></section>
          <section><h2 className="text-xl font-bold">Cómo preparar el PDF</h2><p className="mt-1">Introduce tus medidas en el generador y elige papel Carta o A4. Allí verás el consumo aproximado de tela y la cantidad de páginas según tus medidas. Imprime a tamaño real y comprueba el cuadro de 5 × 5 cm antes de unir las hojas.</p></section>
          <section><h2 className="text-xl font-bold">Antes de cortar</h2><p className="mt-1">{consejo}</p></section>
        </div>
      </main>
    </>
  );
}
