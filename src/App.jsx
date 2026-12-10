import { useState } from "react";
import fondo from "./assets/fondo.jpeg";
import portadalogo from "./assets/portadalogo.jpeg";
import ultimas from "./assets/logoFinal.png";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";

const enlaces = [
  { texto: "Catálogo", href: "#catalogo", color: "hover:text-[#FF2BD6]" },
  { texto: "Personalizados", href: "#personalizar", color: "hover:text-[#00F0FF]" },
  { texto: "Contactos", href: "#contactos", color: "hover:text-[#B6FF00]" },
];

const redes = [
  {
    nombre: "Instagram",
    href: "https://www.instagram.com/TU_USUARIO",
    Icono: FaInstagram,
    estilo: "border-[#FF2BD6] text-[#FF2BD6] hover:bg-[#FF2BD6] shadow-[0_0_10px_#FF2BD6]",
  },
  {
    nombre: "Facebook",
    href: "https://www.facebook.com/TU_PAGINA",
    Icono: FaFacebookF,
    estilo: "border-[#00F0FF] text-[#00F0FF] hover:bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]",
  },
];

export default function App() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  return (
    <div className="min-h-screen  font-mono">
      <header className="bg-[#121212] border-b-4 border-[#FFD400]">
        <nav className="mx-auto flex items-center justify-between h-16 px-4">
          {/* LOGO */}
          <a href="#logo" className="flex items-center">
            <div className="px-2">
              <h1 className="text-xl font-black uppercase tracking-tighter text-[#F2F2F2] leading-none">
                Ultimas <span className="text-[#FFD400]">Luces</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#9A9A9A] mt-1">
               Encendedores la Marthica
              </p>
            </div>
          </a>

          {/* NAV COMPLETO: solo escritorio */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#catalogo"
              className="text-[#F2F2F2] hover:text-[#FFD400] font-black uppercase tracking-widest text-[11px] transition-colors"
            >
              Catálogo
            </a>
            <a
              href="#personalizar"
              className="text-[#F2F2F2] hover:text-[#FFD400] font-black uppercase tracking-widest text-[11px] transition-colors"
            >
              Personalizados
            </a>
          </div>

          {/* LADO DERECHO */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/TU_USUARIO"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F2F2F2] hover:text-[#FFD400] transition-colors"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="https://www.facebook.com/TU_PAGINA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F2F2F2] hover:text-[#FFD400] transition-colors"
            >
              <FaFacebookF size={16} />
            </a>

            {/* BOTÓN 3 RAYAS: solo celular */}
            <button
              onClick={() => setMenuAbierto(!menuAbierto)}
              className="md:hidden text-[#F2F2F2] hover:text-[#FFD400]"
            >
              {menuAbierto ? <HiX size={26} /> : <HiMenu size={26} />}
            </button>
          </div>
        </nav>

        {/* MENÚ DESPLEGABLE: solo celular */}
        {menuAbierto && (
          <div className="md:hidden flex flex-col px-4 pb-4 bg-[#121212]">
            <a
              href="#catalogo"
              onClick={() => setMenuAbierto(false)}
              className="text-[#F2F2F2] hover:text-[#FFD400] font-black uppercase tracking-widest text-[11px] py-4"
            >
              Catálogo
            </a>
            <a
              href="#personalizar"
              onClick={() => setMenuAbierto(false)}
              className="text-[#F2F2F2] hover:text-[#FFD400] font-black uppercase tracking-widest text-[11px] py-4"
            >
              Personalizados
            </a>
          </div>
        )}
      </header>

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-[#121212]">
        <div className="   relative z-10 max-w-7xl mx-auto px-10 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Textos */}
          <div>
            {/* Etiqueta tipo sticker */}
            <span className="inline-block bg-[#FF3B30] text-[#F2F2F2] text-xs uppercase tracking-widest font-black px-7 py-1 mb-5 -rotate-2">
              Edición Limitada
            </span>

            <h2 className=" px-8  text-6xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter text-[#F2F2F2] mb-6">
              Enciende
              <span className="block text-[#FFD400]">tu estilo</span>
            </h2>

            <p className="text-[#9A9A9A] text-base mb-8 leading-relaxed max-w-md  px-10">
              Encendedores personalizados.
            </p>

            {/* Botón con sombra dura */}
            {/*<a
              href="#catalogo"
              className="inline-block bg-[#FFD400] text-[#121212] font-black uppercase tracking-widest text-xs px-8 py-4 border-2 border-[#F2F2F2] shadow-[6px_6px_0_#FF3B30] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_#FF3B30] transition-all duration-150"
            >
              Ver catálogo
            </a>*/}
          </div>

          {/* Imagen del producto (cuando la tengas) */}
          <div className="flex justify-center md:justify-end">
            <img
              src={portadalogo}
              alt="Encendedor personalizado"
              className="w-5/6 h-96 object-cover"
            />
          </div>
        </div>

        {/* CINTA DE PRECAUCIÓN */}
        <div className="bg-[#FFD400] text-[#121212] font-black uppercase tracking-[0.3em] text-xs py-1 overflow-hidden whitespace-nowrap -rotate-0 scale-105">
          <span className="px-4">
            Personalizados ✦ Ediciónes ✦ Hecho en la ciudad ✦ luces ✦ Edición
            limitada ✦ Hecho en la ciudad ✦ Personalizados ✦ Edición limitada
          </span>
        </div>
      </section>

      {/* ─── BLOQUE DE ABAJO ─── */}
      <section className="bg-[#87757594] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start">
          <h3 className="text-3xl px-12 md:text-5xl font-black uppercase leading-tight tracking-tighter text-[#1f1e1d]">
            ¿Cuál es <span className="text-[#1c1b1a]">tu estilo?</span>
          </h3>
          <p className="text-[#646964]  font-  text-base md:text-md leading-relaxed">
            Cada encendedor se personaliza a tu gusto: colores, frases, imágenes
            o el diseño que imagines, cuéntanos tu idea y la hacemos realidad.
          </p>
        </div>
      </section>

      <div id="catalogo" className="grid grid-cols-1">
        <h1 className="text-xl font-black uppercase tracking-widest text-white  flex justify-center p-6 bg-slate-950">
          NUESTRO CATÁLOGO
        </h1>
        <div className="">
          <div className="p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <a
              href="#"
              class="bg-neutral-primary-soft block max-w-sm p-8 border border-default rounded-base shadow-xs hover:bg-neutral-secondary-medium"
            >
              <h5 class="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">
                TODOS LOS ENCENDEDORES
              </h5>
            </a>

            <a
              href="#"
              class="bg-neutral-primary-soft block max-w-sm p-8 border border-default rounded-base shadow-xs hover:bg-neutral-secondary-medium"
            >
              <h5 class="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">
                TEMPORADA
              </h5>
              <p class="text-body"></p>
            </a>
            <a
              href="#"
              class="bg-neutral-primary-soft block max-w-sm p-8 border border-default rounded-base shadow-xs hover:bg-neutral-secondary-medium"
            >
              <h5 class="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">
                PACKS Y COMBOS
              </h5>
              <p class="text-body"></p>
            </a>
            <a
              href="#"
              class="bg-neutral-primary-soft block max-w-sm p-8 border border-default rounded-base shadow-xs hover:bg-neutral-secondary-medium"
            >
              <h5 class="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">
                STIKERS
              </h5>
              <p class="text-body"></p>
            </a>
          </div>
        </div>
      </div>

      {/* ─── Formulario de personalización ─── */}
      <section
        id="personalizar"
        className="bg-neutral-950 px-4 py-10 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-2xl">
          {/* Encabezado */}
          <header className="mb-10 text-center sm:mb-12 ">
            <h2
              id="personalizar"
              className="  font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
            >
              Cuéntanos cómo deseas tu{" "}
              <span className="text-orange-500">personalización</span>
            </h2>

            <p className="mx-auto mt-6 max-w text-[10px]  sm:text-[15px]  leading-7 text-neutral-400 ">
              Escribe tu idea, comparte una imagen de referencia y cuéntanos
              cómo imaginas tu encendedor. Revisaremos tu propuesta y nos
              pondremos en contacto contigo para cotizarla.
            </p>
          </header>

          {/* Tarjeta del formulario */}
          <div className="rounded-2xl border w-auto border-neutral-800 bg-neutral-900/80 p-5  shadow-black/20 sm:p-4 md:p-8">
            <form className="space-y-6">
              {/* Nombre */}
              <div className="space-y-2">
                <label
                  htmlFor="nombre"
                  className="block text-sm font-medium text-neutral-200"
                >
                  Nombre del cliente
                </label>
                <input
                  type="text"
                  name="nombre"
                  id="nombre"
                  placeholder="¿Cómo te llamas?"
                  className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              {/* Descripción */}
              <div className="space-y-2">
                <label
                  htmlFor="descripcion"
                  className="block text-sm font-medium text-neutral-200"
                >
                  Describe tu diseño
                </label>
                <textarea
                  name="descripcion"
                  id="descripcion"
                  rows={5}
                  placeholder="Cuéntanos qué colores, imágenes, frases o detalles te gustaría incluir..."
                  className="w-full resize-y rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-neutral-600 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                />
                <p className="text-xs text-neutral-500">
                  Cuantos más detalles nos des, mejor podremos entender tu idea.
                </p>
              </div>

              {/* Contacto y cantidad */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contacto"
                    className="block text-sm font-medium text-neutral-200"
                  >
                    Medio de contacto
                  </label>
                  <input
                    type="text"
                    name="contacto"
                    id="contacto"
                    placeholder="WhatsApp o teléfono"
                    className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="cantidad"
                    className="block text-sm font-medium text-neutral-200"
                  >
                    Cantidad de encendedores
                  </label>
                  <input
                    type="number"
                    name="cantidad"
                    id="cantidad"
                    min="1"
                    defaultValue="1"
                    className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3.5 text-sm text-white outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
              </div>

              {/* Imagen de referencia */}
              <div className="space-y-2">
                <label
                  htmlFor="imagen"
                  className="block text-sm font-medium text-neutral-200"
                >
                  Imagen de referencia{" "}
                  <span className="font-normal text-neutral-500">
                    (opcional)
                  </span>
                </label>

                <label
                  htmlFor="imagen"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-neutral-700 bg-neutral-950/70 px-5 py-8 text-center transition hover:border-orange-500/70 hover:bg-orange-500/5"
                >
                  <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10 text-orange-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="h-6 w-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-14.25-6L12 4.5m0 0 5.25 6M12 4.5v12"
                      />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-neutral-200">
                    Selecciona una imagen
                  </span>
                  <span className="mt-1 text-xs text-neutral-500">
                    JPG, PNG o WEBP · Opcional
                  </span>
                </label>

                <input
                  type="file"
                  name="imagen"
                  id="imagen"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                />
              </div>

              {/* Botón visual */}
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-4 text-sm font-bold text-black shadow-lg shadow-orange-950/20 transition hover:bg-orange-400"
              >
                Enviar solicitud
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 17 17 7M7 7h10v10"
                  />
                </svg>
              </button>

              <p className="text-center text-xs leading-5 text-neutral-500">
                Tu solicitud será revisada antes de confirmar el precio y los
                detalles del pedido.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-neutral-800 bg-black px-4 py-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 sm:tracking-[0.3em]">
          © 2026 A Fuego Lento · Todos los derechos reservados
        </p>
      </footer>
    </div>
  );
}
