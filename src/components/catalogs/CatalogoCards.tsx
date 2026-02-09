import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import FotoMotor from "@/public/foto1.jpeg";
import FotoMotor2 from "@/public/foto2.jpeg";

const catalogo = [
  {
    title: "Cascos",
    description: "Variedad en estilos y precios",
    image: FotoMotor,
  },
  {
    title: "Accesorios",
    description: "Amortiguadores, resortes, bujes",
    image: FotoMotor2,
  },
  {
    title: "Repuestos",
    description: "Discos, pastillas, kits performance",
    image: FotoMotor,
  },
];

export function CatalogoCards() {
  return (
    <section className="mt-16 bg-[#0a0a0a] px-4 md:px-8">
      {/* Título */}
      <header className="mb-12 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-semibold text-white tracking-wide leading-tight">
          Catálogo
        </h2>
        <p className="mt-3 text-gray-400 text-base max-w-xl mx-auto">
          Repuestos seleccionados para máximo rendimiento
        </p>
      </header>

      {/* Grid */}
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl mx-auto">
        {catalogo.map(({ title, description, image }) => (
          <Card
            key={title}
            className="group overflow-hidden rounded-lg
                       bg-[#121212]
                       border border-transparent
                       transition-shadow duration-300
                       hover:border-orange-600 hover:shadow-lg hover:shadow-orange-600/40"
          >
            {/* Imagen */}
            <div className="relative h-52 w-full overflow-hidden rounded-t-lg">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>

            {/* Contenido */}
            <CardHeader className="px-6 pt-6 pb-2">
              <CardTitle className="text-white text-xl font-semibold">
                {title}
              </CardTitle>
            </CardHeader>

            <CardContent className="px-6 pb-6 pt-0">
              <p className="mb-6 text-gray-400 text-sm leading-relaxed">{description}</p>

              <Button
                variant="default"
                className="w-full bg-orange-600 text-white
                           hover:bg-orange-700 focus:ring-orange-500
                           transition-colors duration-200"
              >
                Ver productos
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
