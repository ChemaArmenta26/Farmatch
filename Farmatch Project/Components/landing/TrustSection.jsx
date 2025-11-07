import React from "react";
import { motion } from "framer-motion";
import { Shield, Users, Sparkles, Award } from "lucide-react";

export default function TrustSection() {
  return (
    <section className="py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #3b82f6 1px, transparent 0)`,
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
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full mb-6 font-semibold">
            <Sparkles className="w-5 h-5" />
            <span>Tecnología de Confianza</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Inteligencia Artificial.{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Supervisión Humana
            </span>
            .
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            La tecnología más avanzada respaldada por expertos médicos
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* IA Ética y Segura */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group"
          >
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl p-8 border-2 border-blue-100 hover:shadow-2xl transition-all duration-300 h-full">
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                IA Ética y Segura
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Nuestro motor de triaje está basado en protocolos médicos
                internacionales (IMSS, WHO, CDC). Cada respuesta es validada
                por algoritmos entrenados con millones de casos médicos reales.
              </p>

              {/* Features */}
              <div className="space-y-3">
                {[
                  "Certificado por autoridades sanitarias",
                  "Cumple con HIPAA y GDPR",
                  "Auditado por médicos independientes",
                  "Actualización continua con nuevos protocolos",
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full"></div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Red Curada */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group"
          >
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 border-2 border-purple-100 hover:shadow-2xl transition-all duration-300 h-full">
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Red Curada de Médicos
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                No somos un directorio abierto. Solo el 5% de los médicos que
                aplican son aceptados. Verificamos cédulas, especialidades,
                experiencia y reseñas antes de aprobar a cada profesional.
              </p>

              {/* Features */}
              <div className="space-y-3">
                {[
                  "100% de médicos verificados con cédula",
                  "Revisión de antecedentes y experiencia",
                  "Evaluación continua de desempeño",
                  "Solo profesionales con 4.5+ estrellas",
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8"
        >
          {[
            { icon: Shield, label: "Datos Encriptados" },
            { icon: Award, label: "Certificado ISO 27001" },
            { icon: Users, label: "50,000+ Usuarios" },
            { icon: Sparkles, label: "Tecnología AI Avanzada" },
          ].map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-md border border-gray-100"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-gray-900">
                  {badge.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}