import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Términos de uso | MoldeFácil",
  alternates: { canonical: "/terminos" },
};

export default function InfoPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl space-y-4 px-5 py-12">
        <h1 className="text-4xl font-extrabold">Términos de uso</h1>
        <p>El generador ayuda a preparar moldes de costura. Comprueba tus medidas, la escala del PDF y el calce de una prueba antes de cortar la tela definitiva.</p><p>Si participas en la comunidad, se aplican las <Link href="/comunidad/normas" className="underline">normas de publicación y moderación</Link>.</p>
      </main>
    </>
  );
}
