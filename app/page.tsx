import Header from "@/src/components/header/Header";
import Image from "next/image";
import Principal from "@/public/principal.png";
import { motion } from "framer-motion";
import { CatalogoCards } from '../src/components/catalogs/CatalogoCards';


export default function Home() {
  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-7xl px-4">
        <section className="relative mt-6 h-[60vh] w-full overflow-hidden rounded-xl">
          <Image
            src={Principal}
            alt="Imagen principal"
            fill
            priority
            className="object-cover"
          />

          {/* Overlay opcional */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Texto encima (opcional) */}
          <div className="relative z-10 flex h-full items-center justify-center text-center text-white">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-wide text-orange-400">
                RPM WORKSHOP
              </h2>
              <p className="mt-3 text-sm md:text-base text-gray-200">
                Taller especializado y repuestos de alto rendimiento
              </p>

              <div className="mt-6 flex justify-center">
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-full bg-orange-600 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-red-700"
                >
                  Ver catálogo
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-7xl px-4">
          <CatalogoCards />
        </div>
      </main>
    </>
  );
}

{/*<main style={{ fontFamily: "Arial, sans-serif" }}>
       Hero x
      <section style={{ padding: "4rem 2rem", textAlign: "center" }}>
        <h1>🏍️ Taller de Motocicletas</h1>
        <p>Mantenimiento y reparación profesional para tu moto</p>

        <div style={{ marginTop: "1.5rem" }}>
          <button style={buttonStyle}>Agendar servicio</button>
          <button style={{ ...buttonStyle, marginLeft: "1rem", background: "#444" }}>
            Contáctanos
          </button>
        </div>
      </section>

      {/* Servicios
      <section style={sectionStyle}>
        <h2>Nuestros Servicios</h2>
        <ul>
          <li>Mantenimiento general</li>
          <li>Cambio de aceite y filtros</li>
          <li>Revisión de frenos</li>
          <li>Diagnóstico eléctrico</li>
          <li>Reparación de motor</li>
        </ul>
      </section>

      {/* Sobre nosotros 
      <section style={sectionStyle}>
        <h2>Sobre Nosotros</h2>
        <p>
          Somos un taller especializado en motocicletas. Trabajamos con todas las
          marcas y ofrecemos un servicio honesto, rápido y seguro.
        </p>
      </section>

      {/* Contacto 
      <section style={sectionStyle}>
        <h2>Contacto</h2>
        <p>📍 Dirección: Calle 123, Ciudad</p>
        <p>📞 Teléfono / WhatsApp: 555-123-456</p>
        <p>🕒 Lunes a Viernes: 9:00 - 18:00</p>
        <p>🕒 Sábados: 9:00 - 14:00</p>
      </section>

      {/* Footer 
      <footer style={footerStyle}>
        <p>© 2026 Taller de Motocicletas. Todos los derechos reservados.</p>
      </footer>
    </main>*/}

const sectionStyle: React.CSSProperties = {
  padding: "2rem",
  maxWidth: "900px",
  margin: "0 auto",
};

const buttonStyle: React.CSSProperties = {
  padding: "0.75rem 1.5rem",
  background: "#e63946",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

const footerStyle: React.CSSProperties = {
  padding: "1.5rem",
  textAlign: "center",
  backgroundColor: "#111",
  color: "#fff",
  marginTop: "3rem",
};
