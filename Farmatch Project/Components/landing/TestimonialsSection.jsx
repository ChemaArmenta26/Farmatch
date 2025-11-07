
import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sofía G.",
      role: "Madre",
      image: "S",
      rating: 5,
      text: "Mi hija con 40 de fiebre a las 3 AM. Estaba en pánico. La app me guió, me dijo que era 'Carril Naranja' y me conectó con un pediatra en 5 minutos. Me tranquilicé instantáneamente.",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      name: "Ana V.",
      role: "Residente Nueva",
      image: "A",
      rating: 5,
      text: "Llegué por primera vez a Culiacán. Usé el directorio de Farmatch para encontrar un dermatólogo con 5 estrellas cerca de mi casa. Agendé todo en la app. Muy sencillo e increíble.",
      gradient: "from-blue-500 to-teal-500",
    },
    {
      name: "Javier M.",
      role: "Ejecutivo",
      image: "J",
      rating: 5,
      text: "Estaba en un hotel en Monterrey y me sentí fatal. Usé el Triaje IA, me asignaron al 'Carril Naranja' y hablé con un doctor. El doctor me atendió rápidamente y me recetó algunos medicamentos. Me salvó el viaje de negocios.",
      gradient: "from-purple-500 to-indigo-500",
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Personas Reales.{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent">
              Soluciones Completas
            </span>
            .
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Miles de usuarios confían en Farmatch para sus necesidades de
            salud
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full relative">
                {/* Quote Icon */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center shadow-lg rotate-12 group-hover:rotate-0 transition-transform">
                  <Quote className="w-6 h-6 text-gray-600" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${testimonial.gradient} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg`}
                  >
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-8 mt-16"
        >
          {[
            { number: "50,000+", label: "Usuarios Activos" },
            { number: "98%", label: "Satisfacción" },
            { number: "<5 min", label: "Tiempo de Respuesta" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-6 text-center border border-blue-100"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sofía G.",
      role: "Madre",
      image: "S",
      rating: 5,
      text: "Mi hija con 40 de fiebre a las 3 AM. Estaba en pánico. La app me guió, me dijo que era 'Carril Naranja' y me conectó con un pediatra en 5 minutos. Me tranquilicé instantáneamente.",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      name: "Ana V.",
      role: "Residente Nueva",
      image: "A",
      rating: 5,
      text: "Llegué por primera vez a Culiacán. Usé el directorio de Farmatch para encontrar un dermatólogo con 5 estrellas cerca de mi casa. Agendé todo en la app. Muy sencillo e increíble.",
      gradient: "from-blue-500 to-teal-500",
    },
    {
      name: "Javier M.",
      role: "Ejecutivo",
      image: "J",
      rating: 5,
      text: "Estaba en un hotel en Monterrey y me sentí fatal. Usé el Triaje IA, me asignaron al 'Carril Naranja' y hablé con un doctor. El doctor me atendió rápidamente y me recetó algunos medicamentos. Me salvó el viaje de negocios.",
      gradient: "from-purple-500 to-indigo-500",
    },
  ];

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Personas Reales.{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent">
              Soluciones Completas
            </span>
            .
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Miles de usuarios confían en Farmatch para sus necesidades de
            salud
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full relative">
                {/* Quote Icon */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center shadow-lg rotate-12 group-hover:rotate-0 transition-transform">
                  <Quote className="w-6 h-6 text-gray-600" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${testimonial.gradient} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg`}
                  >
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-8 mt-16"
        >
          {[
            { number: "50,000+", label: "Usuarios Activos" },
            { number: "98%", label: "Satisfacción" },
            { number: "<5 min", label: "Tiempo de Respuesta" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-6 text-center border border-blue-100"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
