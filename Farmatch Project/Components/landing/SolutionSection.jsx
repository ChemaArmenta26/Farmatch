import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Calendar, Zap, ChevronRight, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SolutionSection({ scrollToSection }) {
  const [activeTab, setActiveTab] = useState(0);

  const solutions = [
    {
      id: "triaje",
      icon: Brain,
      title: "EL NAVEGADOR IA",
      subtitle: "Para Urgencias e Incertidumbre",
      heading: "¿Te sientes mal? Inicia un Triaje.",
      description:
        "No adivines. Chatea con nuestra IA, analiza tus síntomas y obtén un plan de acción claro en 90 segundos. Te diremos si es una emergencia (Carril Rojo), una urgencia (Carril Naranja) o si necesitas un especialista (Carril Amarillo).",
      features: [
        { icon: Zap, text: "Respuesta en 90 segundos" },
        { icon: Shield, text: "Protocolos médicos internacionales" },
        { icon: Clock, text: "Disponible 24/7" },
      ],
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
    },
    {
      id: "directorio",
      icon: Calendar,
      title: "EL DIRECTORIO",
      subtitle: "Para Citas Programadas",
      heading: "¿Sabes qué buscas? Explora el Directorio.",
      description:
        "Si no es una urgencia y ya sabes qué especialista necesitas (o quieres buscar uno), usa nuestro directorio verificado. Filtra por especialidad, ciudad, seguro y reseñas. Agenda tu cita virtual o presencial al instante.",
      features: [
        { icon: Shield, text: "Médicos verificados" },
        { icon: Calendar, text: "Agenda al instante" },
        { icon: ChevronRight, text: "Miles de especialistas" },
      ],
      color: "from-blue-500 to-teal-500",
      bgColor: "bg-blue-50",
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-200 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Tu Salud, Dos Herramientas,{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Una Sola App
            </span>
            .
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Selecciona la herramienta que necesitas según tu situación
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-12 gap-4 flex-wrap">
          {solutions.map((solution, idx) => {
            const Icon = solution.icon;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold transition-all ${
                  activeTab === idx
                    ? `bg-gradient-to-r ${solution.color} text-white shadow-xl scale-105`
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                <Icon className="w-6 h-6" />
                <div className="text-left">
                  <div className="font-bold">{solution.title}</div>
                  <div className="text-xs opacity-90">{solution.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto"
          >
            <div
              className={`${solutions[activeTab].bgColor} rounded-3xl p-8 lg:p-12 border-2 border-gray-200`}
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div>
                  <div
                    className={`inline-flex items-center gap-2 bg-gradient-to-r ${solutions[activeTab].color} text-white px-4 py-2 rounded-full mb-6 font-semibold`}
                  >
                    {React.createElement(solutions[activeTab].icon, {
                      className: "w-5 h-5",
                    })}
                    <span>{solutions[activeTab].title}</span>
                  </div>

                  <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                    {solutions[activeTab].heading}
                  </h3>

                  <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                    {solutions[activeTab].description}
                  </p>

                  <div className="space-y-4 mb-8">
                    {solutions[activeTab].features.map((feature, idx) => {
                      const FeatureIcon = feature.icon;
                      return (
                        <div key={idx} className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 bg-gradient-to-r ${solutions[activeTab].color} rounded-xl flex items-center justify-center`}
                          >
                            <FeatureIcon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-gray-700 font-medium">
                            {feature.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <Button
                    size="lg"
                    className={`bg-gradient-to-r ${solutions[activeTab].color} text-white hover:shadow-xl hover:scale-105 transition-all`}
                    onClick={() =>
                      scrollToSection(
                        activeTab === 0 ? "carriles" : "directorio"
                      )
                    }
                  >
                    {activeTab === 0
                      ? "Ver cómo funcionan los Carriles"
                      : "Explorar el Directorio"}
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>

                {/* Right - Visual Mockup */}
                <div className="relative">
                  <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-200">
                    {activeTab === 0 ? (
                      // IA Chat Mockup
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 border-b pb-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                            <Brain className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">
                              Navegador IA
                            </div>
                            <div className="text-sm text-green-600 flex items-center gap-1">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              En línea
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="bg-gray-100 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                            <p className="text-sm text-gray-700">
                              Hola, soy tu Navegador IA. ¿Cómo te sientes hoy?
                            </p>
                          </div>
                          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl rounded-tr-none p-3 max-w-[80%] ml-auto">
                            <p className="text-sm">
                              Tengo fiebre y dolor de cabeza
                            </p>
                          </div>
                          <div className="bg-gray-100 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                            <p className="text-sm text-gray-700">
                              Entiendo. Déjame hacerte algunas preguntas...
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      // Directory Mockup
                      <div className="space-y-3">
                        <div className="font-bold text-gray-900 mb-4">
                          Especialistas cerca de ti
                        </div>
                        {[
                          {
                            name: "Dr. Carlos Méndez",
                            specialty: "Dermatólogo",
                            rating: 4.9,
                          },
                          {
                            name: "Dra. Ana Martínez",
                            specialty: "Cardióloga",
                            rating: 5.0,
                          },
                          {
                            name: "Dr. Luis Hernández",
                            specialty: "Pediatra",
                            rating: 4.8,
                          },
                        ].map((doctor, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                          >
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                              {doctor.name.charAt(4)}
                            </div>
                            <div className="flex-1">
                              <div className="font-semibold text-sm text-gray-900">
                                {doctor.name}
                              </div>
                              <div className="text-xs text-gray-600">
                                {doctor.specialty}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
                              <span className="text-yellow-600 text-xs font-bold">
                                ★ {doctor.rating}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}