import { ArrowRight, Clock3, MapPin, Phone, Zap } from "lucide-react";

export default function Units({ units = {} }) {
  const defaultMessage = encodeURIComponent("Olá, preciso de uma bateria");
  const firstUnit = Object.values(units)[0];
  const firstPhone = (firstUnit?.whatsapp || "").replace(/\D/g, "");
  const deliveryNumber = firstPhone.startsWith("55")
    ? firstPhone
    : `55${firstPhone}`;
  const deliveryUrl = `https://wa.me/${deliveryNumber}?text=${encodeURIComponent("Olá, gostaria de pedir uma entrega de bateria")}`;

  return (
    <section className="bg-[#0c100e] py-16 text-white md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8">
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-yellow-400">
            <span className="h-[3px] w-5 bg-yellow-400" />
            Nossa loja
          </p>
          <h2 className="text-3xl font-extrabold uppercase leading-tight sm:text-4xl">
            Venha nos <span className="text-yellow-400">visitar</span>
          </h2>
        </div>

        <div className="space-y-5">
          {Object.values(units).map((u) => {
            const phoneDigits = (u.whatsapp || "").replace(/\D/g, "");
            const whatsappNumber = phoneDigits.startsWith("55")
              ? phoneDigits
              : `55${phoneDigits}`;
            const localPhone = phoneDigits.startsWith("55")
              ? phoneDigits.slice(2)
              : phoneDigits;
            const formattedPhone = localPhone.length === 10
              ? `(${localPhone.slice(0, 2)}) ${localPhone.slice(2, 6)}-${localPhone.slice(6)}`
              : localPhone.length === 11
                ? `(${localPhone.slice(0, 2)}) ${localPhone.slice(2, 7)}-${localPhone.slice(7)}`
                : localPhone;
            const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(u.address)}`;
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

            return (
              <div
                key={u.id}
                className="grid gap-5 md:grid-cols-[1.6fr_1fr] md:items-stretch"
              >
                <figure className="relative min-h-[300px] overflow-hidden rounded-2xl md:min-h-[470px]">
                  <img
                    src={`${import.meta.env.BASE_URL}BaterShop-Taguatinga.png`}
                    alt={`Fachada da ${u.name}`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-4 left-4 rounded-lg border border-white/10 bg-black/70 px-3 py-2 text-xs text-gray-200">
                    <span className="font-bold text-yellow-400">BATERSHOP</span>
                    <span className="mx-2 text-gray-500">·</span>
                    QNE 5, Lote 20
                  </figcaption>
                </figure>

                <div className="flex flex-col gap-4">
                  <div className="rounded-2xl border border-white/10 bg-[#151b18] p-5 sm:p-6">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-300">
                      <span className="h-2 w-2 rounded-full bg-green-400" />
                      Nossa unidade
                    </span>

                    <h3 className="text-lg font-bold">{u.name}</h3>
                    <p className="mt-1 text-sm text-gray-400">{u.address}</p>

                    <p className="mt-4 border-l-2 border-yellow-400 pl-3 text-sm text-gray-400">
                      Fachada azul ao lado do colégio ESPU COC
                    </p>

                    <div className="mt-4 space-y-3 text-sm">
                      <p className="flex items-start gap-3 text-gray-300">
                        <Clock3
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400"
                        />
                        <span>
                          Seg a Sex · 8h às 18h
                          <br />
                          <span className="text-gray-400">Sábado · 8h às 13h</span>
                        </span>
                      </p>
                      <a
                        href={`tel:+${whatsappNumber}`}
                        className="flex items-center gap-3 text-gray-300 transition hover:text-white"
                      >
                        <Phone
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-yellow-400"
                        />
                        {formattedPhone}
                      </a>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-green-950/30 transition hover:bg-green-500"
                    >
                      <Zap aria-hidden="true" className="h-4 w-4 fill-current" />
                      Chamar no WhatsApp
                    </a>

                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <a
                        href={`tel:+${whatsappNumber}`}
                        className="rounded-xl border border-white/15 px-4 py-2.5 text-center text-sm font-semibold text-gray-200 transition hover:border-white/30 hover:bg-white/5"
                      >
                        Ligar
                      </a>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-white/15 px-4 py-2.5 text-center text-sm font-semibold text-gray-200 transition hover:border-white/30 hover:bg-white/5"
                      >
                        Como chegar
                      </a>
                    </div>
                  </div>

                  {u.mapEmbedSrc && (
                    <div className="h-32 overflow-hidden rounded-2xl border border-white/10">
                      <iframe
                        title={`Localização de ${u.name}`}
                        src={u.mapEmbedSrc}
                        className="h-full w-full"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {firstUnit && (
          <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl bg-yellow-400 px-5 py-5 text-center text-black sm:flex-row sm:px-7 sm:text-left">
            <p className="font-extrabold uppercase">
              Sem tempo de vir? A bateria vai até você.
            </p>
            <a
              href={deliveryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-bold text-yellow-400 transition hover:bg-gray-800"
            >
              Pedir entrega em até 40 min
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
