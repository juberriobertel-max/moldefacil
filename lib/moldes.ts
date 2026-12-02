import { FASHION_STYLES_CATALOG } from "@/lib/fashionStylesCatalog";

const fichas = {
  wrap_dress: ["vestido-cruzado-midi-manga-kimono", "Prueba el cruce sobre el cuerpo antes de cerrar los costados. Marca dónde se encuentra el escote y dónde vas a sujetar el cinturón."],
  empire_dress: ["vestido-corte-imperio-escote-cuadrado", "Marca la línea bajo el busto en una prueba de tela. Comprueba que el escote cuadrado se apoye sin abrirse antes de unir la falda."],
  shirt_dress: ["vestido-camisero", "Marca el eje del delantero y comprueba la superposición de las dos vistas antes de ubicar los ojales."],
  boho_ruffle_dress: ["vestido-boho-con-bolero", "Divide el ruedo y el bolero en cuatro tramos iguales para repartir el frunce antes de coser."],
  summer_two_piece: ["conjunto-top-corto-y-falda-larga", "Prueba el top y la falda juntos para comprobar la separación entre el borde del top y la cintura."],
  tailored_two_piece: ["conjunto-sastre-blusa-y-palazzo", "Prueba el largo de la pierna con el calzado que usarás y comprueba que la blusa no tire al mover los brazos."],
  peasant_blouse: ["blusa-campesina-hombros-descubiertos", "Comprueba la posición del escote con los brazos levantados. Marca el delantero y la espalda antes de montar las mangas."],
  office_blouse: ["blusa-de-oficina-cuello-redondo", "Prueba la posición de la pinza en el delantero antes de cerrar el costado. Plancha ambas pinzas en la misma dirección."],
  circle_skirt: ["falda-circular-con-pretina", "Antes de rematar el ruedo, deja que la falda cuelgue y revisa el largo. Las zonas al sesgo pueden ceder más que las demás."],
  pencil_skirt: ["falda-lapiz-con-pretina", "Durante la prueba, siéntate y da un paso amplio. Ajusta la holgura antes de rematar las costuras."],
  palazzo_pants: ["pantalon-palazzo-cintura-alta", "Comprueba la altura de tiro y el largo con el calzado previsto. Hilvana la entrepierna para poder rectificar antes del cierre."],
  high_waist_shorts: ["short-cintura-alta-con-bolsillos", "Monta y prueba los bolsillos antes de cerrar los costados. Comprueba que queden planos al sentarte."],
} as const;

export const moldes = FASHION_STYLES_CATALOG.flatMap((preset) => {
  const ficha = fichas[preset.id as keyof typeof fichas];
  return ficha ? [{ preset, slug: ficha[0], consejo: ficha[1] }] : [];
});
