import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, X } from "lucide-react";

const GoogleMark = ({ className = "h-6 w-6" }) => (
    <svg className={className} viewBox="0 0 48 48" aria-label="Google">
        <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 7l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
        <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
        <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
);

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

    {
        name: "William Dos Santos",
        image: "",
        text: "Comprei bateria pra minha moto, e para o meu carro... Muito satisfeito com atendimento e preços do pessoal, Recomendo.",
    },

    {
        name: "Cleide Alves",
        image: "",
        text: "Excelente atendimento , preços ótimo , super indico , sou cliente a mas de 5 anos !",
    },

    {
        name: "Patricia Gomes Silva",
        image: "",
        text: "Atendimento rápido, preço justo, nos tirou do sufoco na rua... Excelente atendimento",
    },

    {
        name: "Wilson Matos de Souza",
        image: "",
        text: "Serviço perfeito!!!! Proficionalismo exemplar. Super recomendo!!!!",
    },

    {
        name: "21 Agência Produtora 21",
        image: "",
        text: "Cliente a mais de cinco anos e nunca tive qualquer tipo de problema, com atendimento ou baterias compradas lá",
    },
];

const Testimonials = () => {
    const trackRef = useRef(null);
    const [activePage, setActivePage] = useState(0);
    const [selectedReview, setSelectedReview] = useState(null);

    const scrollByCard = (direction) => {
        const track = trackRef.current;
        if (!track) return;

        const card = track.querySelector("article");
        const gap = 24;
        const distance = card ? card.offsetWidth + gap : track.clientWidth;
        const maxScroll = track.scrollWidth - track.clientWidth;

        if (direction > 0) {
            if (track.scrollLeft >= maxScroll - 2) {
                track.scrollTo({ left: 0, behavior: "smooth" });
            } else {
                track.scrollBy({ left: distance, behavior: "smooth" });
            }
            return;
        }

        if (track.scrollLeft <= 2) {
            track.scrollTo({ left: maxScroll, behavior: "smooth" });
        } else {
            track.scrollBy({ left: -distance, behavior: "smooth" });
        }
    };

    const updateActivePage = () => {
        const track = trackRef.current;
        if (!track) return;

        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll <= 0) {
            setActivePage(0);
            return;
        }

        const pageCount = testimonials.length;
        setActivePage(Math.round((track.scrollLeft / maxScroll) * (pageCount - 1)));
    };

    const goToPage = (page) => {
        const track = trackRef.current;
        if (!track) return;

        const maxScroll = track.scrollWidth - track.clientWidth;
        const pageCount = testimonials.length;
        const left = pageCount <= 1 ? 0 : (page / (pageCount - 1)) * maxScroll;

        track.scrollTo({ left, behavior: "smooth" });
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
                            <span>Com base em 11 avaliações no Google</span>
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
                        {testimonials.map((item, index) => {
                            const initials = item.name.split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase();

                            return (
                                <motion.article
                                    key={item.name}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.22, delay: (index % 3) * 0.04, ease: "easeOut" }}
                                    viewport={{ once: true, amount: 0.12 }}
                                    className="group min-w-[85%] sm:min-w-[48%] lg:min-w-[31.7%] snap-start flex min-h-[340px] flex-col gap-4 rounded-[20px] border border-slate-200 bg-slate-50 p-7 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_32px_-18px_rgba(15,23,42,.28)]"
                                >
                                    <div className="flex text-yellow-400" aria-label="5 de 5 estrelas">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={18} className="fill-current" />
                                        ))}
                                    </div>
                                    <p className="line-clamp-6 flex-1 text-[15px] leading-7 text-slate-600">"{item.text}"</p>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedReview(item)}
                                        className="self-start border-0 bg-transparent p-0 text-sm font-bold text-slate-950 underline decoration-slate-300 underline-offset-4 transition hover:decoration-slate-950"
                                    >
                                        Ler mais
                                    </button>
                                    <div className="flex items-center gap-3 border-t border-slate-200 pt-4">
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} className="h-11 w-11 rounded-full object-cover" />
                                        ) : (
                                            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-slate-500 text-sm font-bold text-white" aria-label={`Avatar de ${item.name}`}>
                                                {initials}
                                            </div>
                                        )}
                                        <div className="min-w-0 flex-1">
                                            <h4 className="truncate font-bold text-slate-950">{item.name}</h4>
                                            <span className="text-sm text-slate-500">Avaliação no Google</span>
                                        </div>
                                        <GoogleMark className="h-6 w-6 shrink-0" />
                                    </div>
                                </motion.article>
                            );
                        })}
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

            {selectedReview && (
                <div
                    className="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 px-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="review-modal-name"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setSelectedReview(null);
                    }}
                >
                    <div className="relative w-full max-w-lg rounded-2xl bg-white p-7 shadow-2xl md:p-8">
                        <button
                            type="button"
                            onClick={() => setSelectedReview(null)}
                            aria-label="Fechar avaliação"
                            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-950 transition hover:bg-slate-200"
                        >
                            <X size={18} />
                        </button>
                        <div className="mb-5 flex text-yellow-400" aria-label="5 de 5 estrelas">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={19} className="fill-current" />
                            ))}
                        </div>
                        <p className="max-h-[45vh] overflow-y-auto pr-2 leading-7 text-slate-600">"{selectedReview.text}"</p>
                        <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                            {selectedReview.image ? (
                                <img src={selectedReview.image} alt={selectedReview.name} className="h-11 w-11 rounded-full object-cover" />
                            ) : (
                                <div className="grid h-11 w-11 place-items-center rounded-full bg-slate-500 text-sm font-bold text-white">
                                    {selectedReview.name.split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase()}
                                </div>
                            )}
                            <div>
                                <h4 id="review-modal-name" className="font-bold text-slate-950">{selectedReview.name}</h4>
                                <span className="text-sm text-slate-500">Avaliação no Google</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Testimonials;