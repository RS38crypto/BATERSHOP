import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
    {
        name: "Celso Rios de Oliveira",
        image: "",
        text: "Bom atendimento. Muito honestos. Já ia comprar uma bateria nova, mas detectaram que a minha antiga ainda estava na garantia. E ainda me emprestaram uma bateria reserva até que o processo de verificação da garantia da bateria fosse concluída. Resultado: Era só problema de carga, deram uma boa carga lenta e a bateria ficou boa novamente. Solucionaram meu problema e não gastei nada. Ainda existe gente honesta no mundo.",
    },

    {
        name: "Jason Rodrigues",
        image: "",
        text: "Sempre que eu preciso de uma bateria procuro Batershop, sempre com bom atendimento e preço justo sou cliente desde 2019, e fica aqui meu sincero agradecimento por sempre ser muito bem atendido em especial pelo Rangel, obrigado mesmo, desejo sucesso pra vocês!!!",
    },

    {
        name: "José Pompílio Gonzaga",
        image: "",
        text: "Excelente atendimento. Rápido no orçamento e também no serviço. O Rangel, que foi quem fez a troca da bateria, foi atencioso e eficiente. Recomendo!",
    },

    {
        name: "Eduardo Vinicius Coelho",
        image: "",
        text: "Gostei muito, o rapaz que trocou a bateria informou antes de medir a bateria quais valores deveriam ser atingido para manter a bateria antiga ou substituir. Trocou super rápido. Indico muito!",
    },

    {
        name: "Munize Gonçalves",
        image: "",
        text: "Meu carro acabou a bateria no meio da rua, eu liguei pra Batershop, falei com o proprietário e na mesma hora eles enviaram o colaborador deles para me socorrer. Gente vocês estão de parabéns a qualidade no atendimento, a rapidez e a presteza com que me atenderam superam qualquer um. Vocês são top",
    },

    {
        name: "Hudson Coutinho",
        image: "",
        text: "Recebi um excelente atendimento , preço justo, recomendo e voltarei quando precisar novamente. Agradecimento pela agilidade na troca de minha bateria. até breve.",
    },
];

const Testimonials = () => {
    const trackRef = useRef(null);
    const [activePage, setActivePage] = useState(0);

    const scrollByCard = (direction) => {
        const track = trackRef.current;
        if (!track) return;

        const card = track.querySelector("article");
        const gap = 24;
        const distance = card ? card.offsetWidth + gap : track.clientWidth;
        track.scrollBy({ left: distance * direction, behavior: "smooth" });
    };

    const updateActivePage = () => {
        const track = trackRef.current;
        if (!track) return;

        const card = track.querySelector("article");
        if (!card) return;

        const cardDistance = card.offsetWidth + 24;
        setActivePage(Math.round(track.scrollLeft / cardDistance));
    };

    const goToPage = (page) => {
        const track = trackRef.current;
        if (!track) return;

        const card = track.querySelector("article");
        if (!card) return;

        track.scrollTo({ left: page * (card.offsetWidth + 24), behavior: "smooth" });
    };

    return (
        <section className="py-20 bg-white" id="avaliacoes">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.15 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        O que nossos clientes dizem
                    </h2>
                    <div className="flex flex-col items-center justify-center gap-4 text-gray-600">
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <span className="text-xl font-bold text-slate-950">5.0</span>
                            <div className="flex text-yellow-400" aria-label="5 de 5 estrelas">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={18} className="fill-current" />
                                ))}
                            </div>
                            <span>Com base em 6 avaliações no Google</span>
                        </div>
                        <a
                            href="https://www.google.com/maps?cid=3133053218419491699&hl=pt-BR"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                        >
                            Avaliar no Google
                        </a>
                    </div>
                </motion.div>

                <div className="relative">
                    <div
                        ref={trackRef}
                        onScroll={updateActivePage}
                        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-hide"
                        style={{ scrollbarWidth: "none" }}
                    >
                        {testimonials.map((item, index) => (
                            <motion.article
                                key={item.name}
                                tabIndex="0"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: index * 0.05 }}
                                viewport={{ once: true, amount: 0.15 }}
                                className="group relative min-w-[85%] sm:min-w-[48%] lg:min-w-[31.7%] snap-start min-h-[390px] overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-left shadow-md outline-none transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl focus:-translate-y-1 focus:border-slate-300 focus:shadow-xl"
                            >
                                <div className="flex h-32 items-center justify-center bg-gradient-to-br from-yellow-300 via-amber-100 to-slate-100">
                                    {item.image ? (
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="grid h-20 w-20 place-items-center rounded-full border-4 border-white bg-slate-950 text-2xl font-bold text-white shadow-lg" aria-label={`Avatar de ${item.name}`}>
                                            {item.name.split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase()}
                                        </div>
                                    )}
                                </div>

                                <div className="p-7">
                                    <div className="mb-4 flex text-yellow-400" aria-label="5 de 5 estrelas">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={18} className="fill-current" />
                                        ))}
                                    </div>
                                    <p className="mb-6 line-clamp-4 text-gray-600 leading-relaxed">"{item.text}"</p>
                                    <div className="border-t border-slate-200 pt-4">
                                        <h4 className="font-semibold text-slate-950">{item.name}</h4>
                                        <span className="text-sm text-slate-500">Avaliação no Google</span>
                                    </div>
                                </div>

                                <div className="absolute inset-0 flex translate-y-full flex-col justify-between bg-slate-950 p-7 text-white transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus:translate-y-0">
                                    <div>
                                        <div className="mb-5 flex text-yellow-400" aria-hidden="true">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={18} className="fill-current" />
                                            ))}
                                        </div>
                                        <p className="text-sm leading-7 text-slate-100">"{item.text}"</p>
                                    </div>
                                    <div className="border-t border-slate-700 pt-4">
                                        <h4 className="font-bold text-white">{item.name}</h4>
                                        <span className="text-sm text-slate-300">Avaliação no Google</span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    <div className="mt-2 flex items-center justify-center gap-4">
                        <button
                            type="button"
                            onClick={() => scrollByCard(-1)}
                            aria-label="Avaliações anteriores"
                            className="grid h-11 w-11 place-items-center rounded-full border border-slate-300 bg-white text-slate-950 transition hover:bg-slate-950 hover:text-white"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <div className="flex items-center gap-2" aria-label="Escolher avaliação">
                            {testimonials.map((item, page) => (
                                <button
                                    key={item.name}
                                    type="button"
                                    onClick={() => goToPage(page)}
                                    aria-label={`Ir para a avaliação ${page + 1}`}
                                    aria-current={activePage === page ? "true" : undefined}
                                    className={`h-2 rounded-full transition-all ${activePage === page ? "w-7 bg-slate-950" : "w-2 bg-slate-300"}`}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => scrollByCard(1)}
                            aria-label="Próximas avaliações"
                            className="grid h-11 w-11 place-items-center rounded-full border border-slate-300 bg-white text-slate-950 transition hover:bg-slate-950 hover:text-white"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;