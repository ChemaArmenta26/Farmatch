import React from "react";
import { motion } from "framer-motion";
import { HelpCircle, Search, Luggage } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    {
      icon: HelpCircle,
      title: "¿Es grave o puede esperar?",
      description:
        "Tu hijo tiene fiebre a las 2 AM y no sabes si es para ir a urgencias o si una videollamada es suficiente.",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: Search,
      title: "¿Quién es el mejor doctor?",
      description:
        "Eres nuevo en la ciudad o necesitas un especialista y no sabes por dónde empezar a buscar uno de confianza.",
      color: "from-blue-500 to-teal-500",
    },
    {
      icon: Luggage,
      title: "¿De viaje y enfermo?",
      description:
        "Estás fuera de casa y no tienes idea de dónde está el hospital más cercano, un médico de confianza o una farmacia abierta.",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #000 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            La salud no debería ser tan{" "}
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              complicada
            </span>
            .
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Todos enfrentamos situaciones donde no sabemos qué hacer con nuestra
            salud
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, idx) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 h-full">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${problem.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {problem.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}