import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ClipboardList, Send, MapPin, Compass } from "lucide-react";
import FadeUp from "./FadeUp";

export default function ContactFormSection() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [fase, setFase] = useState("Iniciando uma pesquisa");
  const [valor, setValor] = useState("R$ 1 milhão a R$ 1,5 milhão");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nome || !email || !telefone) return;
    
    setIsSubmitting(true);
    // Simulate luxury API gateway post
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setNome("");
      setEmail("");
      setTelefone("");
    }, 1500);
  };

  return (
    <section 
      id="contact-form-section" 
      className="relative w-full bg-[#111111] py-20 md:py-32 border-t border-[#D8D8D2]/10 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct elegant visitation invite layout with coordinates mapping */}
          <FadeUp direction="right" distance={30} duration={1.2} className="lg:col-span-5 space-y-8" id="contact-invite-col">
            <div>
              <span className="text-[10px] tracking-[0.3em] text-[#C9C7BA] uppercase block font-mono mb-3">
                Plantão de Vendas
              </span>
              <h2 className="font-display font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#D8D8D2] tracking-[-0.05em] leading-[1.12]">
                Venha nos visitar no Solo Blvd.
              </h2>
              <p className="text-xs sm:text-sm text-[#D8D8D2]/60 font-light leading-relaxed mt-4">
                Se preferir, visite diretamente a obra no nosso plantão de vendas. Descubra a maquete física, sinta as texturas dos materiais selecionados e converse diretamente com nossos arquitetos residentistas.
              </p>
            </div>

            {/* Address Frame element with map links */}
            <div className="p-6 bg-[#151515] border border-[#D8D8D2]/10 relative group" id="contact-address-card">
              <div className="absolute top-0 right-0 w-8 h-[1px] bg-[#C9C7BA]" />
              <div className="flex gap-4 items-start">
                <MapPin className="text-[#C9C7BA] mt-1 shrink-0" size={18} />
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#D8D8D2]/50 block">Plantão e Memorial de Obra</span>
                  <p className="text-xs text-[#D8D8D2] font-light">
                    Av. Cruz e Souza, 537 - Campinas<br />
                    São José - SC, 88101-040
                  </p>
                  <span className="text-[10px] text-[#C9C7BA]/70 font-mono inline-block pt-2">
                    ➜ Aberto diariamente das 09h às 19h
                  </span>
                </div>
              </div>
            </div>
            
            <div className="text-[10px] text-[#D8D8D2]/45 font-mono flex items-center gap-2">
              <Compass size={12} className="text-[#C9C7BA]" />
              <span>Zilli Construtora &copy; Todos os direitos reservados.</span>
            </div>
          </FadeUp>

          {/* Right Column: Premium Form inputs */}
          <FadeUp direction="left" delay={0.15} distance={30} duration={1.2} className="lg:col-span-7" id="contact-form-col">
            <div className="bg-[#151515] p-8 md:p-12 border border-[#D8D8D2]/10 relative">
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#C9C7BA] block mb-2 font-mono">
                Registro Digital
              </span>
              <h3 className="font-display font-light text-2xl sm:text-3xl text-white tracking-tight mb-2">
                Tem interesse no Solo Blvd.?
              </h3>
              <p className="text-xs text-[#D8D8D2]/55 font-light leading-relaxed mb-8">
                Preencha os campos abaixo e entraremos em contato com você em breve para uma apresentação personalizada.
              </p>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form-fields"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    
                    {/* Integrated Form fields grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label htmlFor="input-nome" className="text-[10px] uppercase font-mono tracking-widest text-[#D8D8D2]/60 block">Nominal Completo</label>
                        <input
                          id="input-nome"
                          type="text"
                          required
                          placeholder="Digite seu nome"
                          value={nome}
                          onChange={(e) => setNome(e.target.value)}
                          className="w-full bg-[#111111] border border-[#D8D8D2]/15 focus:border-[#C9C7BA] p-4 text-xs font-light text-white outline-none rounded-none transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="input-email" className="text-[10px] uppercase font-mono tracking-widest text-[#D8D8D2]/60 block">Correio Eletrônico</label>
                        <input
                          id="input-email"
                          type="email"
                          required
                          placeholder="Ex: seunome@servico.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-[#111111] border border-[#D8D8D2]/15 focus:border-[#C9C7BA] p-4 text-xs font-light text-white outline-none rounded-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label htmlFor="input-telefone" className="text-[10px] uppercase font-mono tracking-widest text-[#D8D8D2]/60 block">Telefone de Contato</label>
                        <input
                          id="input-telefone"
                          type="tel"
                          required
                          placeholder="Ex: (48) 99999-9999"
                          value={telefone}
                          onChange={(e) => setTelefone(e.target.value)}
                          className="w-full bg-[#111111] border border-[#D8D8D2]/15 focus:border-[#C9C7BA] p-4 text-xs font-light text-white outline-none rounded-none transition-all"
                        />
                      </div>

                      {/* Dropdown: Fase da compra */}
                      <div className="space-y-1.5">
                        <label htmlFor="select-fase" className="text-[10px] uppercase font-mono tracking-widest text-[#D8D8D2]/60 block">Em que fase você está?</label>
                        <select
                          id="select-fase"
                          value={fase}
                          onChange={(e) => setFase(e.target.value)}
                          className="w-full bg-[#111111] border border-[#D8D8D2]/15 focus:border-[#C9C7BA] p-4 text-xs font-light text-white outline-none rounded-none transition-all appearance-none cursor-pointer"
                        >
                          <option value="Iniciando uma pesquisa">Iniciando uma pesquisa</option>
                          <option value="Buscando comprar logo">Buscando comprar logo nos próximos meses</option>
                          <option value="Apenas conhecendo o empreendimento">Apenas conhecendo o empreendimento</option>
                          <option value="Investidor qualificado">Investidor qualificado</option>
                        </select>
                      </div>
                    </div>

                    {/* Preconceito de investimento dropdown */}
                    <div className="space-y-1.5">
                      <label htmlFor="select-valor" className="text-[10px] uppercase font-mono tracking-widest text-[#D8D8D2]/60 block">Que valor pretende investir no seu futuro imóvel?</label>
                      <select
                        id="select-valor"
                        value={valor}
                        onChange={(e) => setValor(e.target.value)}
                        className="w-full bg-[#111111] border border-[#D8D8D2]/15 focus:border-[#C9C7BA] p-4 text-xs font-light text-white outline-none rounded-none transition-all appearance-none cursor-pointer"
                      >
                        <option value="Até R$ 1 milhão">Até R$ 1 milhão</option>
                        <option value="R$ 1 milhão a R$ 1,5 milhão">R$ 1 milhão a R$ 1,5 milhão</option>
                        <option value="R$ 1,5 milhão a R$ 2 milhões">R$ 1,5 milhão a R$ 2 milhões</option>
                        <option value="Acima de R$ 2 milhões">Acima de R$ 2 milhões</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 bg-[#D8D8D2] hover:bg-white text-[#111111] text-xs font-semibold uppercase tracking-[0.2em] shadow-xl transition-all duration-300 flex items-center justify-center cursor-pointer rounded-none"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center">
                          <span className="w-5 h-5 rounded-full border-2 border-[#111111] border-t-transparent animate-spin" />
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2.5 w-full text-center">
                          <span>Receber Apresentação Privada</span>
                          <Send size={12} className="shrink-0" />
                        </div>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    className="p-8 text-center bg-[#111111] border border-[#C9C7BA]/40 space-y-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <div className="w-12 h-12 bg-[#C9C7BA]/10 rounded-full flex items-center justify-center mx-auto text-[#C9C7BA]">
                      <Check size={20} />
                    </div>
                    <h4 className="font-display font-light text-xl text-white">
                      Registro Concluído com Sucesso!
                    </h4>
                    <p className="text-xs text-[#D8D8D2]/70 font-light max-w-md mx-auto leading-relaxed">
                      Sua solicitação para o empreendimento <strong className="text-white">Solo Blvd.</strong> foi armazenada em nossos canais digitais privados. Um de nossos arquitetos consultores da Zilli entrará em contato de imediato para apresentar o book digital.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#C9C7BA] font-light underline pt-2 cursor-pointer"
                    >
                      Enviar novo registro
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeUp>

        </div>
      </div>
    </section>
  );
}
