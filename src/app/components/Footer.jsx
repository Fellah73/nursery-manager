"use client";

import { motion } from "framer-motion";
import { Baby, Heart, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const quickLinks = [
    { label: "À propos", href: "#about" },
    { label: "Programmes", href: "#programs" },
    { label: "Activités", href: "#activities" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: FaFacebook, href: "#", color: "hover:text-blue-500" },
    { icon: FaInstagram, href: "#", color: "hover:text-pink-500" },
    { icon: FaTiktok, href: "#", color: "hover:text-gray-800" },
    { icon: FaYoutube, href: "#", color: "hover:text-red-500" },
  ];

  return (
    <footer id="contact" className="bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 text-white relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Baby className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Crèche El Amel</h3>
                <p className="text-sm text-white/70">Where every child shines</p>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Offrant un environnement sûr et stimulant où les enfants peuvent 
              explorer, apprendre et s'épanouir depuis 2010.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center ${social.color} transition-colors backdrop-blur-sm`}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-4">Liens Rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 flex-shrink-0 text-pink-400 mt-0.5" />
                <span className="text-sm">123 Rue des Fleurs, Alger, Algérie</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Phone className="w-5 h-5 flex-shrink-0 text-pink-400" />
                <span className="text-sm">+213 555 123 456</span>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <Mail className="w-5 h-5 flex-shrink-0 text-pink-400" />
                <span className="text-sm">contact@creche-elamel.dz</span>
              </li>
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-4">Horaires</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li className="flex justify-between">
                <span>Dimanche - Jeudi</span>
                <span className="font-semibold text-white">08:00 - 17:00</span>
              </li>
              <li className="flex justify-between">
                <span>Vendredi - Samedi</span>
                <span className="font-semibold text-pink-400">Fermé</span>
              </li>
            </ul>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-6 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20"
            >
              <p className="text-xs text-white/80 mb-2">🎉 Inscription Ouverte</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full text-sm font-bold shadow-lg"
              >
                S'inscrire Maintenant
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2024 Crèche El Amel. Tous droits réservés.
            </p>
            
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <span>Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
              </motion.div>
              <span>for children</span>
            </div>

            <div className="flex gap-6 text-sm">
              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="text-white/60 hover:text-white transition-colors"
              >
                Politique de Confidentialité
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="text-white/60 hover:text-white transition-colors"
              >
                Conditions d'Utilisation
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500" />
    </footer>
  );
};

export default Footer;
