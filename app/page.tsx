"use client"

import { useState, useEffect } from "react"
import { Clock, History, Award, Target, Flame } from "lucide-react"

export default function RelayRaceSlide() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const members = [
    { name: "Vitor Hugo Nogueira", order: 1 },
    { name: "Jhones", order: 2 },
    { name: "João Pedro", order: 3 },
  ]

  const benefits = [
    { icon: "💪", text: "Melhora a condição física e resistência" },
    { icon: "🤝", text: "Fortalece espírito de equipe" },
    { icon: "🧠", text: "Desenvolve coordenação e agilidade" },
    { icon: "❤️", text: "Saúde do coração e pulmões" },
    { icon: "⚔️", text: "Estimula disciplina e estratégia" },
  ]

  const slides = [
    { id: "cover", name: "Capa" },
    { id: "team", name: "Equipe" },
    { id: "rules", name: "Regras" },
    { id: "sequence", name: "Sequência" },
    { id: "history", name: "História" },
    { id: "benefits", name: "Benefícios" },
    { id: "conclusion", name: "Conclusão" },
  ]

  useEffect(() => {
    if (!isAutoPlay) return
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearTimeout(timer)
  }, [currentSlide, isAutoPlay, slides.length])

  const CoverSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900 to-black flex items-center justify-center px-4 sm:px-6 relative overflow-hidden">
      {/* Background image for cover */}
      <div className="absolute inset-0 opacity-30">
        <img src="/images/cover-relay.jpg" alt="Relay race background" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-orange-900/70 to-black/80"></div>

      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-orange-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl animate-fade-in-up w-full">
        <div className="mb-4 sm:mb-8 inline-block animate-bounce-subtle">
          <Flame className="w-12 sm:w-16 h-12 sm:h-16 text-orange-500" />
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-4 sm:mb-6 text-balance leading-tight">
          <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
            Corrida de Revezamento
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-slate-200 mb-2 font-semibold">
          Trabalho de Educação Física
        </p>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 mb-6 sm:mb-12">Turma 8°C</p>

        <div className="bg-orange-500/20 border-2 border-orange-500 rounded-xl sm:rounded-2xl p-6 sm:p-8 mb-8 sm:mb-12 backdrop-blur-sm animate-fade-in-down animation-delay-200 mx-auto">
          <p className="text-base sm:text-lg text-slate-200 mb-4 sm:mb-6 font-semibold">Alunos:</p>
          <div className="space-y-2 sm:space-y-3">
            {members.map((member, idx) => (
              <p
                key={idx}
                className="text-lg sm:text-xl md:text-2xl font-bold text-white hover:text-orange-400 transition-colors"
                style={{
                  animationDelay: `${300 + idx * 100}ms`,
                  animation: "fade-in-up 0.8s ease-out backwards",
                }}
              >
                {member.name}
              </p>
            ))}
          </div>

          <div className="border-t border-orange-500/30 mt-4 sm:mt-6 pt-4 sm:pt-6">
            <p className="text-base sm:text-lg text-slate-200 mb-1 sm:mb-2">Professora:</p>
            <p className="text-xl sm:text-2xl font-bold text-orange-400">Carol</p>
          </div>
        </div>

        <p className="text-slate-400 text-sm sm:text-base md:text-lg">Clique no slide ou use as setas para navegar →</p>
      </div>
    </div>
  )

  const TeamSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white p-4 sm:p-6 md:p-12 flex items-center relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-20">
        <img src="/images/runners.jpg" alt="Athletes background" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-800/70 to-black/80"></div>

      <div className="max-w-7xl mx-auto w-full animate-fade-in-up relative z-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-8 sm:mb-12 text-balance">
          Nossos <span className="text-orange-500">Integrantes</span>
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {members.map((member, idx) => (
            <div
              key={idx}
              className="group"
              style={{
                animationDelay: `${idx * 150}ms`,
                animation: "slide-in-left 0.8s ease-out backwards",
              }}
            >
              <div className="bg-gradient-to-br from-orange-500/20 to-slate-800/50 border-2 border-orange-500/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center hover:border-orange-500 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-orange-500/20 h-full">
                <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-orange-500 flex items-center justify-center font-black text-2xl sm:text-3xl text-black mb-6 group-hover:scale-110 transition-transform">
                  {member.order}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold mb-4 text-balance">{member.name}</h2>
                <p className="text-orange-400 font-semibold text-base sm:text-lg">
                  Correr {member.order === 1 ? "primeiro" : member.order === 2 ? "segundo" : "terceiro"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const RulesSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white p-4 sm:p-6 md:p-12 flex items-center relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-15">
        <img src="/images/track.jpg" alt="Track background" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-800/80 to-black/85"></div>

      <div className="max-w-4xl mx-auto w-full animate-fade-in-up relative z-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-8 sm:mb-12 text-balance flex items-center gap-3 flex-wrap">
          <Target className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-orange-500 flex-shrink-0" />
          Regras Básicas
        </h1>

        <div className="space-y-4 sm:space-y-6">
          {[
            "Cada participante deve dar 3 voltas completas ao redor da quadra",
            "Corrida em revezamento, passando o bastão para o próximo colega",
            "Tempo coletivo, contado até que todos completem as voltas",
            "Foco no trabalho em equipe, não em competição individual",
          ].map((rule, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-r from-orange-500/10 to-transparent border-l-4 border-orange-500 rounded-lg sm:rounded-xl p-4 sm:p-6 hover:from-orange-500/20 transition-all"
              style={{
                animationDelay: `${idx * 150}ms`,
                animation: "slide-in-right 0.8s ease-out backwards",
              }}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <span className="text-orange-500 font-black text-xl sm:text-2xl flex-shrink-0 mt-1">{idx + 1}</span>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed">{rule}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const SequenceSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white p-4 sm:p-6 md:p-12 flex items-center relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-20">
        <img src="/images/baton-pass.jpg" alt="Baton passing background" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/75 to-black/80"></div>

      <div className="max-w-6xl mx-auto w-full animate-fade-in-up relative z-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-8 sm:mb-12 text-balance flex items-center gap-3 flex-wrap">
          <Clock className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-orange-500 flex-shrink-0" />
          Sequência da Corrida
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {members.map((member, idx) => (
            <div
              key={idx}
              className="relative"
              style={{
                animationDelay: `${idx * 200}ms`,
                animation: "bounce-subtle 2s infinite",
              }}
            >
              <div className="bg-gradient-to-br from-orange-500/30 to-orange-500/5 border-2 border-orange-500/50 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center hover:border-orange-500 hover:shadow-lg hover:shadow-orange-500/20 transition-all">
                <div className="text-5xl sm:text-6xl font-black text-orange-400 mb-3 sm:mb-4">{member.order}</div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-balance">{member.name}</h3>
                <p className="text-orange-300 font-semibold text-sm sm:text-base">3 voltas completas</p>
              </div>
              {idx < members.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 lg:-right-6 transform -translate-y-1/2">
                  <div className="w-10 lg:w-12 h-10 lg:h-12 bg-orange-500 rounded-full flex items-center justify-center text-2xl font-bold animate-pulse">
                    →
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-orange-500/20 to-orange-500/5 border-2 border-orange-500 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-orange-400">
            ⏱️ Tempo total aproximado: 10 minutos e 30 segundos
          </p>
        </div>
      </div>
    </div>
  )

  const HistorySlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white p-4 sm:p-6 md:p-12 flex items-center">
      <div className="max-w-4xl mx-auto w-full animate-fade-in-up">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-8 sm:mb-12 text-balance flex items-center gap-3 flex-wrap">
          <History className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-orange-500 flex-shrink-0" />
          História do Revezamento
        </h1>

        <div className="space-y-4 sm:space-y-6">
          {[
            {
              period: "Origem Antiga",
              text: "A corrida de revezamento tem origem em antigos mensageiros que entregavam mensagens correndo e passando bastões ou símbolos.",
            },
            {
              period: "Era Moderna (1912)",
              text: "Tornou-se modalidade oficial do atletismo nas Olimpíadas de 1912, com provas como 4x100m e 4x400m.",
            },
            {
              period: "Atualidade",
              text: "Praticada em escolas, clubes esportivos e treinos militares, exigindo cooperação e resistência física.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-r from-slate-800 to-slate-700 border border-orange-500/30 rounded-lg sm:rounded-2xl p-4 sm:p-8 hover:border-orange-500/60 transition-all"
              style={{
                animationDelay: `${idx * 200}ms`,
                animation: "slide-in-left 0.8s ease-out backwards",
              }}
            >
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-orange-400 mb-2 sm:mb-3">{item.period}</h3>
              <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const BenefitsSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white p-4 sm:p-6 md:p-12 flex items-center">
      <div className="max-w-6xl mx-auto w-full animate-fade-in-up">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-8 sm:mb-12 text-balance flex items-center gap-3 flex-wrap">
          <Award className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 text-orange-500 flex-shrink-0" />
          Benefícios do Revezamento
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-orange-500/20 to-slate-800/50 border-2 border-orange-500/30 rounded-lg sm:rounded-2xl p-4 sm:p-6 hover:border-orange-500 hover:shadow-lg hover:shadow-orange-500/20 transition-all text-center group"
              style={{
                animationDelay: `${idx * 100}ms`,
                animation: "fade-in-up 0.8s ease-out backwards",
              }}
            >
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 leading-relaxed">{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const ConclusionSlide = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white p-4 sm:p-6 md:p-12 flex items-center">
      <div className="max-w-4xl mx-auto w-full animate-fade-in-up">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-8 sm:mb-12 text-balance">
          Conclusão
        </h1>

        <div className="bg-gradient-to-r from-orange-500/20 to-orange-500/5 border-2 border-orange-500/50 rounded-xl sm:rounded-2xl p-6 sm:p-12">
          <p className="text-lg sm:text-xl md:text-2xl leading-relaxed text-slate-100 mb-6 sm:mb-8 text-balance">
            A corrida de revezamento demonstrou que o{" "}
            <strong className="text-orange-400">trabalho em grupo é essencial</strong> para alcançar bons resultados.
            Cada integrante teve um papel importante, e juntos conseguimos completar o desafio com{" "}
            <strong className="text-orange-400">união, esforço e determinação</strong>.
          </p>

          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-slate-200 text-balance">
            Essa modalidade exemplifica perfeitamente como a <strong className="text-orange-400">cooperação</strong>{" "}
            supera a competição individual, mostrando que quando trabalhamos juntos, somos muito mais fortes.
          </p>
        </div>

        <div className="mt-8 sm:mt-12 text-center">
          <p className="text-slate-400 text-base sm:text-lg">Obrigado pela atenção!</p>
        </div>
      </div>
    </div>
  )

  // Render current slide
  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <CoverSlide />
      case 1:
        return <TeamSlide />
      case 2:
        return <RulesSlide />
      case 3:
        return <SequenceSlide />
      case 4:
        return <HistorySlide />
      case 5:
        return <BenefitsSlide />
      case 6:
        return <ConclusionSlide />
      default:
        return <CoverSlide />
    }
  }

  return (
    <main className="w-full min-h-screen bg-black">
      {renderSlide()}

      <div className="fixed bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3 sm:gap-6 bg-slate-900/90 backdrop-blur-md px-4 sm:px-8 py-3 sm:py-4 rounded-full border border-orange-500/30 flex-wrap justify-center max-w-full">
        <button
          onClick={() => {
            setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
            setIsAutoPlay(false)
          }}
          className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center font-bold text-black text-sm sm:text-base transition-all hover:scale-110 flex-shrink-0"
        >
          ←
        </button>

        <div className="flex gap-1 sm:gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentSlide(idx)
                setIsAutoPlay(false)
              }}
              className={`w-2 sm:w-3 h-2 sm:h-3 rounded-full transition-all ${
                idx === currentSlide ? "bg-orange-500 w-6 sm:w-8" : "bg-slate-600 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length)
            setIsAutoPlay(false)
          }}
          className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center font-bold text-black text-sm sm:text-base transition-all hover:scale-110 flex-shrink-0"
        >
          →
        </button>

        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-semibold transition-all text-sm sm:text-base flex-shrink-0 ${
            isAutoPlay ? "bg-orange-500 text-black" : "bg-slate-700 text-white"
          }`}
        >
          {isAutoPlay ? "⏸" : "▶"}
        </button>
      </div>

      <div className="fixed top-4 sm:top-6 right-4 sm:right-6 z-50 bg-slate-900/90 backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-orange-500/30 text-white font-semibold text-sm sm:text-base">
        {currentSlide + 1} / {slides.length}
      </div>
    </main>
  )
}
