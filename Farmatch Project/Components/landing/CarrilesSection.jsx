import React from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Zap,
  Calendar,
  Hospital,
  Video,
  Users,
} from "lucide-react";

export default function CarrilesSection() {
  const carriles = [
    {
      id: "carriles",
      color: "red",
      icon: AlertCircle,
      title: "Carril Rojo",
      subtitle: "Emergencia",
      description:
        "Debes ir al Hospital. Te localizamos los 3 mejores y te ayudamos a pedir transporte.",
      features: [
        { icon: Hospital, text: "Hospitales más cercanos" },
        { icon: Zap, text: "Llamada a emergencias" },
        { icon: AlertCircle, text: "Guía de primeros auxilios" },
      ],
      gradient: "from-red-500 to-red-600",
      bgGradient: "from-red-50 to-orange-50",
    },
    {
      color: "orange",
      icon: Zap,
      title: "Carril Naranja",
      subtitle: "Urgencia",
      description:
        "Atención Hoy. Te conectamos con un médico por videollamada en <10 min o un médico a domicilio en <60 min.",
      features: [
        { icon: Video, text: "Videollamada en 10 min" },
        { icon: Users, text: "Médico a domicilio en 60 min" },
        { icon: Zap, text: "Receta digital inmediata" },
      ],
      gradient: "from-orange-500 to-orange-600",
      bgGradient: "from-orange-50 to-yellow-50",
    },
    {
      color: "yellow",
      icon: Calendar,
      title: "Carril Amarillo",
      subtitle: "Especialista",
      description:
        "Atención Programada. Te agendamos con un especialista de primer nivel para tu condición.",
      features: [
        { icon: Calendar, text: "Cita con especialista" },
        { icon: Users, text: "Red de médicos verificados" },
        { icon: Zap, text: "Seguimiento personalizado" },
      ],
      gradient: "from-yellow-500 to-yellow-600",
      bgGradient: "from-yellow-50 to-green-50",
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Un Vistazo Profundo:{" "}
            <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              El Navegador IA
            </span>
            .
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Cuando usas el Triaje de IA, no te damos una lista de opciones.
            <br />
            <span className="font-semibold">
              Te damos una acción concreta:
            </span>
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {carriles.map((carril, idx) => {
            const Icon = carril.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="group"
              >
                <div
                  className={`relative bg-gradient-to-br ${carril.bgGradient} rounded-3xl p-8 border-2 border-gray-200 hover:shadow-2xl transition-all duration-300 h-full`}
                >
                  {/* Glow Effect */}
                  <div
                    className={`absolute -inset-0.5 bg-gradient-to-r ${carril.gradient} rounded-3xl opacity-0 group-hover:opacity-20 blur transition-opacity`}
                  ></div>

                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${carril.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          {carril.title}
                        </h3>
                        <p
                          className={`text-sm font-semibold ${
                            carril.color === "red"
                              ? "text-red-600"
                              : carril.color === "orange"
                              ? "text-orange-600"
                              : "text-yellow-600"
                          }`}
                        >
                          {carril.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                      {carril.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3">
                      {carril.features.map((feature, fIdx) => {
                        const FeatureIcon = feature.icon;
                        return (
                          <div
                            key={fIdx}
                            className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-3"
                          >
                            <div
                              className={`w-8 h-8 bg-gradient-to-br ${carril.gradient} rounded-lg flex items-center justify-center`}
                            >
                              <FeatureIcon className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-gray-700 font-medium text-sm">
                              {feature.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Badge */}
                    <div
                      className={`mt-6 inline-flex items-center gap-2 bg-gradient-to-r ${carril.gradient} text-white px-4 py-2 rounded-full text-sm font-bold`}
                    >
                      <Zap className="w-4 h-4" />
                      Respuesta inmediata
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}