import { FASHION_STYLES_CATALOG } from "@/lib/fashionStylesCatalog";

const fichas = {
  wrap_dress: ["vestido-cruzado-midi-manga-kimono", "Prueba el cruce sobre el cuerpo antes de cerrar los costados. Marca dónde se encuentra el escote y dónde vas a sujetar el cinturón.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/9026bb3f-4700-4903-a9ac-2f68e8546f4b.png"],
  empire_dress: ["vestido-corte-imperio-escote-cuadrado", "Marca la línea bajo el busto en una prueba de tela. Comprueba que el escote cuadrado se apoye sin abrirse antes de unir la falda.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/c4d07b1a-f30d-4541-b255-f37f68743002.png"],
  shirt_dress: ["vestido-camisero", "Marca el eje del delantero y comprueba la superposición de las dos vistas antes de ubicar los ojales.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/c5984f0a-ef04-4789-b593-ddd0a405e766.png"],
  boho_ruffle_dress: ["vestido-boho-con-bolero", "Divide el ruedo y el bolero en cuatro tramos iguales para repartir el frunce antes de coser.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/a7950211-f644-4e5c-8412-2d0e187f4f08.png"],
  summer_two_piece: ["conjunto-top-corto-y-falda-larga", "Prueba el top y la falda juntos para comprobar la separación entre el borde del top y la cintura.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/b545b293-4b83-4448-9158-01d31ae53e24.png"],
  tailored_two_piece: ["conjunto-sastre-blusa-y-palazzo", "Prueba el largo de la pierna con el calzado que usarás y comprueba que la blusa no tire al mover los brazos.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/a6839832-8ae0-47b0-9afa-b586caeab5d8.png"],
  peasant_blouse: ["blusa-campesina-hombros-descubiertos", "Comprueba la posición del escote con los brazos levantados. Marca el delantero y la espalda antes de montar las mangas.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/7a4e33d9-c0f4-4208-b36e-3dcf9e763428.png"],
  office_blouse: ["blusa-de-oficina-cuello-redondo", "Prueba la posición de la pinza en el delantero antes de cerrar el costado. Plancha ambas pinzas en la misma dirección.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/8d34fff1-f55a-4c21-aaf2-3c0a88750b82.png"],
  circle_skirt: ["falda-circular-con-pretina", "Antes de rematar el ruedo, deja que la falda cuelgue y revisa el largo. Las zonas al sesgo pueden ceder más que las demás.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/da03cc24-e1ee-4df5-adae-b7588b68d4e9.png"],
  pencil_skirt: ["falda-lapiz-con-pretina", "Durante la prueba, siéntate y da un paso amplio. Ajusta la holgura antes de rematar las costuras.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/575648e3-66ae-496a-8a46-1ddd82825108.png"],
  palazzo_pants: ["pantalon-palazzo-cintura-alta", "Comprueba la altura de tiro y el largo con el calzado previsto. Hilvana la entrepierna para poder rectificar antes del cierre.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/80b4faa0-cff7-46bc-9732-e0a9b7962b18.png"],
  high_waist_shorts: ["short-cintura-alta-con-bolsillos", "Monta y prueba los bolsillos antes de cerrar los costados. Comprueba que queden planos al sentarte.", "https://d2ol7oe51mr4n9.cloudfront.net/user_3MI3JfYkojGVs9aIIzUAOACne4c/9235aa1c-4bf6-4994-9c93-c262b0e9861c.png"],
} as const;

export const moldes = FASHION_STYLES_CATALOG.flatMap((preset) => {
  const ficha = fichas[preset.id as keyof typeof fichas];
  return ficha ? [{ preset, slug: ficha[0], consejo: ficha[1], pinImage: ficha[2] }] : [];
});
