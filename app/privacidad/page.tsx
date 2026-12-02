import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacidad | MoldeFácil",
  alternates: { canonical: "/privacidad" },
};

export default function InfoPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl space-y-4 px-5 py-12">
        <h1 className="text-4xl font-extrabold">Privacidad</h1>
        <p>El generador calcula el patrón y prepara el PDF en tu navegador. Si guardas medidas o avances en el taller, puedes eliminarlos desde la herramienta o desde los ajustes del navegador.</p><p>Si abres una cuenta o publicas en la comunidad, revisa el <Link href="/comunidad/privacidad" className="underline">aviso de privacidad de la comunidad</Link>, que explica los datos y controles de ese servicio.</p>
      </main>
    </>
  );
}
