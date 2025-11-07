
import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";

export default function Footer({ scrollToSection }) {
  const footerSections = [
    {
      title: "Producto",
      links: [
        { label: "Triaje IA", action: () => scrollToSection("triaje") },
        {
          label: "Directorio de Médicos",
          action: () => scrollToSection("directorio"),
        },
        { label: "Precios", action: () => {} },
        { label: "Descargar App", action: () => {} },
      ],
    },
    {
      title: "Compañía",
      links: [
        { label: "Nosotros", action: () => {} },
        { label: "Blog", action: () => {} },
        { label: "Prensa", action: () => {} },
        { label: "Únete al equipo médico", action: () => {} },
        { label: "Carreras", action: () => {} },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Aviso de Privacidad", action: () => {} },
        { label: "Términos y Condiciones", action: () => {} },
        { label: "Contacto", action: () => {} },
      ],
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Column 1 - Logo & Social */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <span className="text-2xl font-bold">Farmatch</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Tu centro de control de salud. Resuelve urgencias con IA o agenda
              con especialistas.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-br hover:from-blue-500 hover:to-teal-500 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Other Columns */}
          {footerSections.map((section, idx) => (
            <div key={idx}>
              <h3 className="font-bold text-lg mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <button
                      onClick={link.action}
                      className="text-gray-400 hover:text-white transition-colors block"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <div className="text-sm text-gray-400">Email</div>
                <div className="font-semibold">contacto@farmatch.com</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-teal-400" />
              </div>
              <div>
                <div className="text-sm text-gray-400">Soporte</div>
                <div className="font-semibold">01-800-FARMATCH (327-6282)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Legal Notice */}
        <div className="bg-gradient-to-r from-red-900/20 to-orange-900/20 border border-red-800/30 rounded-2xl p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">!</span>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-red-300 mb-2">
                Aviso Legal Importante
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                Farmatch es una herramienta de triaje y orientación médica.
                No reemplaza el criterio de un profesional de la salud ni
                proporciona diagnósticos definitivos.{" "}
                <span className="font-semibold text-white">
                  Si crees que tu vida está en riesgo, llama inmediatamente al
                  911 o acude al servicio de emergencias más cercano.
                </span>{" "}
                Nuestro servicio es complementario y busca orientarte hacia la
                mejor opción de atención para tu situación específica.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <div>
            © {new Date().getFullYear()} Farmatch. Todos los derechos
            reservados.
          </div>
          <div className="flex gap-6">
            <button className="hover:text-white transition-colors">
              Privacidad
            </button>
            <button className="hover:text-white transition-colors">
              Términos
            </button>
            <button className="hover:text-white transition-colors">
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
