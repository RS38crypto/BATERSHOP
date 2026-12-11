import React from "react";

export default function Hero({ units = {}, unitKey = "unidade1" }) {
  const selected = units[unitKey] || units.unidade1 || Object.values(units)[0] || {};

  return (
    <section
      className="relative w-full bg-black text-white md:aspect-[2880/1305]"
    >
      <div
        className="absolute inset-0 hidden bg-[length:100%_100%] bg-right bg-no-repeat md:block"
        style={{
          backgroundImage: `url('${import.meta.env.BASE_URL}arte-notebook.png')`,
        }}
      />
      <img
        src={`${import.meta.env.BASE_URL}arte-notebook.png`}
        alt="Arte promocional da BaterShop com baterias e atendimento"
        className="block h-auto w-full md:hidden"
      />
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0) 85%)",
        }}
      />

      <div className="relative max-w-4xl px-5 py-7 text-left sm:px-6 md:ml-4 md:px-6 md:py-32 lg:ml-8">
        <h1 className="text-3xl font-extrabold leading-tight break-words sm:text-5xl md:text-6xl">
          {selected.title || "BATERSHOP BATERIAS AUTOMOTIVAS EM BRASÍLIA"}
        </h1>

        <p className="mt-4 text-gray-300 max-w-2xl text-base sm:text-lg">
          {selected.description ||
            "Atendimento em até 40 minutos | Entrega e Instalação no Local"}
        </p>

        <div className="mt-10">
          <a
            href="https://wa.me/556130218830?text=Olá,%20gostaria%20de%20solicitar%20um%20atendimento"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full rounded-full bg-emerald-500 px-8 py-4 text-center font-semibold text-white shadow-lg transition hover:bg-emerald-600 sm:w-auto"
          >
            Solicitar atendimento agora
          </a>
        </div>
      </div>
    </section>
  );
}
