import { motion, AnimatePresence } from "motion/react";
import { X, Check } from "lucide-react";
import { useState, FormEvent } from "react";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegisterModal({ isOpen, onClose }: RegisterModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    fase: "Iniciando uma pesquisa",
    valor: "R$ 1 milhão a R$ 1,5 milhão",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      fase: "Iniciando uma pesquisa",
      valor: "R$ 1 milhão a R$ 1,5 milhão",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="register-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            id="modal-backdrop"
            className="absolute inset-0 bg-[#111111]/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            id="modal-container"
            className="relative bg-[#151515] border border-[#D8D8D2]/18 w-full max-w-lg overflow-hidden text-[#D8D8D2] z-10"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0 }}
          >
            {/* Fine architectural linear grids */}
            <div className="absolute inset-x-0 top-0 h-[10px] bg-gradient-to-r from-[#C9C7BA]/30 via-transparent to-[#C9C7BA]/30" />
            <div className="absolute inset-y-0 left-0 w-[1px] bg-[#D8D8D2]/5" />
            <div className="absolute inset-y-0 right-0 w-[1px] bg-[#D8D8D2]/5" />

            {/* Header */}
            <div className="px-8 pt-8 pb-4 flex items-center justify-between border-b border-[#D8D8D2]/10">
              <div>
                <span className="text-[10px] tracking-[0.2em] font-light text-[#C9C7BA] uppercase block mb-1">
                  Atendimento Exclusivo
                </span>
                <h3 className="font-display font-light text-2xl tracking-tight text-[#D8D8D2]/90">
                  Solo Blvd.
                </h3>
              </div>
              <button
                id="close-modal-x"
                onClick={onClose}
                className="w-10 h-10 border border-[#D8D8D2]/10 flex items-center justify-center hover:bg-[#D8D8D2]/5 text-[#D8D8D2]/60 hover:text-[#D8D8D2] transition-colors cursor-pointer"
                aria-label="Close form"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-8">
              {!submitted ? (
                <form id="register-viewing-form" onSubmit={handleSubmit} className="space-y-5">
                  <p className="text-xs text-[#D8D8D2]/60 leading-relaxed font-light mb-6">
                    Preencha os campos abaixo de forma ágil para receber a tabela de vendas atualizada e o memorial descritivo assinado pela Zilli Construtora.
                  </p>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-[#D8D8D2]/50 font-light block">
                      Nome Completo
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#111111] border border-[#D8D8D2]/15 p-3 text-xs text-[#D8D8D2] placeholder-[#D8D8D2]/30 outline-none focus:border-[#C9C7BA] transition-colors"
                      placeholder="Seu nome completo"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#D8D8D2]/50 font-light block">
                        E-mail
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#111111] border border-[#D8D8D2]/15 p-3 text-xs text-[#D8D8D2] placeholder-[#D8D8D2]/30 outline-none focus:border-[#C9C7BA] transition-colors"
                        placeholder="Ex: seuemail@servico.com"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#D8D8D2]/50 font-light block">
                        Telefone / WhatsApp
                      </label>
                      <input
                        id="phone-input"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#111111] border border-[#D8D8D2]/15 p-3 text-xs text-[#D8D8D2] placeholder-[#D8D8D2]/30 outline-none focus:border-[#C9C7BA] transition-colors"
                        placeholder="Ex: (48) 99999-9999"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-[#D8D8D2]/50 font-light block">
                      Em que fase você está?
                    </label>
                    <select
                      id="residence-select"
                      value={formData.fase}
                      onChange={(e) => setFormData({ ...formData, fase: e.target.value })}
                      className="w-full bg-[#111111] border border-[#D8D8D2]/15 p-3 text-xs text-[#D8D8D2] outline-none focus:border-[#C9C7BA] transition-colors cursor-pointer"
                    >
                      <option value="Iniciando uma pesquisa">Iniciando uma pesquisa</option>
                      <option value="Buscando comprar logo">Buscando comprar logo nos próximos meses</option>
                      <option value="Apenas conhecendo o empreendimento">Apenas conhecendo o empreendimento</option>
                      <option value="Investidor qualificado">Investidor qualificado</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-[#D8D8D2]/50 font-light block">
                      Pretensão de Investimento
                    </label>
                    <select
                      id="investment-select"
                      value={formData.valor}
                      onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                      className="w-full bg-[#111111] border border-[#D8D8D2]/15 p-3 text-xs text-[#D8D8D2] outline-none focus:border-[#C9C7BA] transition-colors cursor-pointer"
                    >
                      <option value="Até R$ 1 milhão">Até R$ 1 milhão</option>
                      <option value="R$ 1 milhão a R$ 1,5 milhão">R$ 1 milhão a R$ 1,5 milhão</option>
                      <option value="R$ 1,5 milhão a R$ 2 milhões">R$ 1,5 milhão a R$ 2 milhões</option>
                      <option value="Acima de R$ 2 milhões">Acima de R$ 2 milhões</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      id="submit-register-btn"
                      type="submit"
                      className="w-full bg-[#D8D8D2] text-[#111111] py-4 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-white transition-colors cursor-pointer"
                    >
                      Inicar Atendimento Exclusivo
                    </button>
                  </div>
                </form>
              ) : (
                <div id="modal-success-screen" className="py-12 text-center flex flex-col items-center justify-center space-y-6">
                  <div className="w-16 h-16 rounded-full border border-[#C9C7BA]/50 flex items-center justify-center text-[#C9C7BA]">
                    <Check size={28} id="success-check-icon" />
                  </div>
                  <div className="space-y-2 max-w-sm">
                    <span className="text-[10px] tracking-[0.25em] font-light text-[#C9C7BA] uppercase">
                      Solicitação Registrada
                    </span>
                    <h4 className="font-display font-light text-xl text-[#D8D8D2]/90">
                      Obrigado por seu interesse
                    </h4>
                    <p className="text-xs text-[#D8D8D2]/60 leading-relaxed font-light">
                      Obrigado, <span className="text-[#D8D8D2]">{formData.name}</span>. Entraremos em contato muito em breve com o book digital completo do Solo Blvd.
                    </p>
                  </div>
                  <div className="pt-4 w-full">
                    <button
                      id="success-dismiss-btn"
                      onClick={handleReset}
                      className="w-full border border-[#D8D8D2]/25 hover:border-[#D8D8D2] py-3 text-[10px] uppercase tracking-wider text-[#D8D8D2] transition-colors cursor-pointer"
                    >
                      Voltar ao Empreendimento
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
