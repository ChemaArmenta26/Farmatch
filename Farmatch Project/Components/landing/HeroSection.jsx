import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, User, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection({ scrollToSection }) {
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: MessageSquare,
      title: "Chat IA",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: User,
      title: "Perfil Doctor",
      color: "from-teal-500 to-teal-600",
    },
    {
      icon: MapPin,
      title: "Mapa Farmacias",
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-blue-50 to-transparent opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-teal-50 to-transparent rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">
                Tecnología + Medicina
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Tu Centro de Control de{" "}
              <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                Salud
              </span>
              .
            </h1>

            <h2 className="text-2xl lg:text-3xl text-gray-700 mb-6 font-medium">
              Resuelve una urgencia con IA o agenda con el especialista que
              buscas.
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              ¿Te sientes mal y no sabes qué hacer? ¿Necesitas un dermatólogo
              en tu ciudad? Resuelve todo desde una sola app.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-6 text-lg font-semibold hover:shadow-xl hover:scale-105 transition-all"
                onClick={() => scrollToSection("triaje")}
              >
                Iniciar Triaje de Síntomas
              </Button>
              <button
                onClick={() => scrollToSection("directorio")}
                className="text-blue-600 font-semibold text-lg hover:gap-3 flex items-center gap-2 transition-all group"
              >
                o Buscar un especialista ahora
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto w-80 h-[600px]">
              {/* Phone Frame */}
              <div className="absolute inset-0 bg-gray-900 rounded-[3rem] shadow-2xl border-8 border-gray-900">
                {/* Screen */}
                <div className="absolute inset-2 bg-white rounded-[2.5rem] overflow-hidden">
                  {/* Status Bar */}
                  <div className="h-8 bg-gradient-to-b from-gray-50 to-white flex items-center justify-between px-6 text-xs">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-3 bg-gray-300 rounded-sm"></div>
                      <div className="w-4 h-3 bg-gray-300 rounded-sm"></div>
                      <div className="w-4 h-3 bg-gray-300 rounded-sm"></div>
                    </div>
                  </div>

                  {/* Dynamic Content */}
                  <div className="p-6">
                    {features.map((feature, idx) => {
                      const Icon = feature.icon;
                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0 }}
                          animate={{
                            opacity: activeFeature === idx ? 1 : 0,
                            scale: activeFeature === idx ? 1 : 0.95,
                          }}
                          transition={{ duration: 0.5 }}
                          className={`absolute inset-6 top-14 ${
                            activeFeature === idx ? "block" : "hidden"
                          }`}
                        >
                          <div
                            className={`w-full h-full bg-gradient-to-br ${feature.color} rounded-3xl p-6 flex flex-col items-center justify-center shadow-lg`}
                          >
                            <Icon className="w-20 h-20 text-white mb-4" />
                            <h3 className="text-2xl font-bold text-white">
                              {feature.title}
                            </h3>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Feature Indicators */}
                  <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
                    {features.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveFeature(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          activeFeature === idx
                            ? "bg-blue-600 w-6"
                            : "bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-20 w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl shadow-lg opacity-80"
              />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -left-4 bottom-32 w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-500 rounded-xl shadow-lg opacity-80"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}