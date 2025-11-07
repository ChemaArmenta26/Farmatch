import React from "react";
import { motion } from "framer-motion";
import { Smartphone, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FinalCTASection() {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-300 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-blue-600 via-teal-500 to-blue-600 rounded-3xl p-12 lg:p-16 text-center text-white shadow-2xl relative overflow-hidden"
        >
          {/* Animated Background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Deja de tener 5 apps de salud.
                <br />
                Toma el control con una sola.
              </h2>
            </motion.div>

            <p className="text-xl lg:text-2xl mb-10 opacity-95 max-w-3xl mx-auto">
              Ya sea que necesites una respuesta urgente, un especialista de
              confianza, o un medicamento, todo está aquí.{" "}
              <span className="font-bold">Descarga la app.</span>
            </p>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                size="lg"
                className="bg-black hover:bg-gray-900 text-white px-8 py-6 text-lg font-semibold rounded-2xl shadow-xl hover:scale-105 transition-all flex items-center gap-3"
              >
                <Apple className="w-6 h-6" />
                Descargar en App Store
              </Button>
              <Button
                size="lg"
                className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-6 text-lg font-semibold rounded-2xl shadow-xl hover:scale-105 transition-all flex items-center gap-3"
              >
                <Smartphone className="w-6 h-6" />
                Descargar en Google Play
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="opacity-90">Descarga gratuita</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="opacity-90">Sin suscripción requerida</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="opacity-90">Disponible 24/7</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}