"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

export function DigitalBroker({ property, profileData }: { property?: any, profileData?: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Bem-vindo ao Imob Experience OS. Sou seu Advisor de Ativos e já analisei sua estratégia de rotina. Como posso auxiliar na sua estratégia de moradia hoje?" }
  ]);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const handleOpenBroker = () => {
      setIsOpen(true);
      setMessages(prev => {
        // Prevent duplicate automatic messages
        if (prev[prev.length - 1]?.content.includes("agendar") || prev[prev.length - 1]?.content.includes("Dossiê")) return prev;
        return [
          ...prev, 
          { role: "user", content: "Gostaria de solicitar um atendimento com o consultor especialista." },
          { role: "assistant", content: "Excelente escolha. Nossa equipe especializada é o passo ideal para validar a curadoria que realizamos para você. Qual o melhor momento na sua agenda para reservarmos este atendimento?" }
        ];
      });
    };
    
    window.addEventListener('open-broker-chat', handleOpenBroker);
    return () => window.removeEventListener('open-broker-chat', handleOpenBroker);
  }, []);

  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!inputValue.trim() || isTyping) return;
    
    setIsTyping(true);
    const userText = inputValue;
    
    // A última mensagem do assistente está no state atual antes do usuário enviar
    const lastAssistantMsg = messages.slice().reverse().find(m => m.role === 'assistant')?.content || "";
    
    setMessages(prev => [...prev, { role: "user", content: userText }]);
    setInputValue("");
    
    // Simulate AI response
    setTimeout(() => {
      let responseContent = "";

      if (lastAssistantMsg.includes("Deseja confirmar?")) {
         if (userText.toLowerCase().match(/sim|ok|quero|confirmo|pode|marcar|com certeza/)) {
           
           // Fetch the three data points from previous interactions
           // O Telefone está na mensagem do usuário antes de "Dados validados com sucesso"
           const phoneMsg = messages.slice().reverse().find((m, i, arr) => m.role === 'user' && arr[i-1]?.content.includes("Dados validados com sucesso"));
           // O CPF está na mensagem do usuário antes de "E, por fim, o seu número de *Celular"
           const cpfMsg = messages.slice().reverse().find((m, i, arr) => m.role === 'user' && arr[i-1]?.content.includes("o seu número de *Celular"));
           // O Nome está na mensagem do usuário antes de "Agora, por favor, informe o seu *CPF*"
           const nameMsg = messages.slice().reverse().find((m, i, arr) => m.role === 'user' && arr[i-1]?.content.includes("informe o seu *CPF*"));

           const nameRaw = nameMsg?.content || "Não informado";
           const cpfRaw = cpfMsg?.content || "Não informado";
           const phoneRaw = phoneMsg?.content || "Não informado";

           const name = nameRaw;
           const cpfNumbers = cpfRaw.replace(/\D/g, '');
           const cpf = cpfNumbers.length === 11 ? cpfNumbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4") : cpfRaw;
           const phoneNumbers = phoneRaw.replace(/\D/g, '');
           const phone = phoneNumbers.length >= 10 ? phoneNumbers.replace(/(\d{2})(\d{4,5})(\d{4})/, "($1) $2-$3") : phoneRaw;

           const ticketNumber = "EXP-" + Math.floor(Math.random() * 90000 + 10000);
           const propertyName = property?.title || property?.name || "Dashboard Experience (Geral)";

           let analysisText = "";
           if (profileData) {
             analysisText = `\n\n*Perfil do Cliente (Análise OS):*\nFaturamento: ${profileData.income || 'N/A'}\nComposição Familiar: ${profileData.family || 'N/A'}\nTrabalho: ${profileData.lifestyle || 'N/A'}\nVibe Ideal: ${profileData.vibe || 'N/A'}`;
           }

           // Chama a API local disparar a mensagem - FORA do setState
           fetch('http://' + window.location.hostname + ':3006/send', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({
                   number: '5564992413336',
                   message: `🚨 *SOLICITAÇÃO DE AGENDAMENTO EXCLUSIVO* 🚨\n\n*Dados Informados:*\nNome: ${name}\nCPF: ${cpf}\nCelular: ${phone}\n\n*Imóvel/Contexto:* ${propertyName}\n*Reserva:* ${ticketNumber}${analysisText}`
               })
           }).catch(err => console.error('Erro ao enviar whatsapp:', err));

           responseContent = "Experiência confirmada com sucesso! Acabei de enviar uma mensagem direta para o nosso Concierge no número (64) 99241-3336 com os detalhes da sua reserva e seus dados de liberação. Pedi para ele entrar em contato com você imediatamente. Aguarde o contato em instantes!";
         } else {
           responseContent = "Entendido. Sigo à disposição para quando desejar agendar a visita ou caso queira explorar outras opções de alto padrão no nosso portfólio.";
         }
      } else if (lastAssistantMsg.includes("o seu número de *Celular")) {
         const digits = userText.replace(/\D/g, '').length;
         if (digits < 10) {
             responseContent = "O número de celular parece incompleto. Por favor, digite o seu número de *Celular (com DDD)* com todos os dígitos.";
         } else {
             responseContent = "Dados validados com sucesso pelo nosso sistema de segurança. Farei a reserva da agenda para você agora mesmo. Deseja confirmar?";
         }
      } else if (lastAssistantMsg.includes("informe o seu *CPF*")) {
         const digits = userText.replace(/\D/g, '').length;
         if (digits !== 11) {
             responseContent = "O CPF digitado não contém 11 dígitos. Por favor, digite um *CPF* válido (apenas números ou com pontuação).";
         } else {
             responseContent = "Certo. E, por fim, o seu número de *Celular (com DDD)* para o Concierge entrar em contato.";
         }
      } else if (lastAssistantMsg.includes("informe seu *Nome Completo*")) {
         const firstName = userText.trim().split(' ')[0];
         responseContent = `Obrigado, ${firstName}. Agora, por favor, informe o seu *CPF*.`;
      } else if (lastAssistantMsg.includes("Qual o melhor momento")) {
         responseContent = "Perfeito. Para garantir a sua segurança e já deixarmos o seu acesso exclusivo pré-liberado na portaria do condomínio, precisamos de alguns dados. Primeiro, por favor, me informe seu *Nome Completo*.";
      } else {
         responseContent = "Compreendo. Como posso auxiliar mais em relação aos nossos ativos de alto padrão?";
      }

      setMessages(prev => [...prev, { role: "assistant", content: responseContent }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Chat toggle button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full bg-brand-gold text-black flex items-center justify-center shadow-gold-glow z-[100] hover:scale-110 transition-transform ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Sparkles className="w-5 h-5 absolute top-3 right-3 text-white" />
        <MessageSquare className="w-6 h-6" />
      </motion.button>

      {/* Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 w-[90vw] max-w-[400px] h-[600px] max-h-[80vh] bg-surface/90 backdrop-blur-xl border border-surface-border rounded-3xl overflow-hidden z-[110] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-border bg-black/50">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full border border-brand-gold/50 bg-gradient-to-br from-surface to-black flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-surface" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-white">Assistente Virtuoso</h3>
                  <p className="text-xs text-brand-gold">Online agora</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4 text-neutral-400" />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex max-w-[85%] ${msg.role === 'user' ? 'self-end' : 'self-start'}`}>
                  <div className={`p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-brand-gold text-black rounded-tr-sm' 
                      : 'bg-white/5 border border-white/10 text-neutral-200 rounded-tl-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-black/50 border-t border-surface-border">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Pergunte sobre o imóvel..."
                  className="w-full bg-white/5 border border-surface-border rounded-full pl-6 pr-12 py-3 text-sm focus:outline-none focus:border-brand-gold/50 text-white placeholder-neutral-500 transition-colors"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 w-10 h-10 rounded-full bg-brand-gold text-black flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
