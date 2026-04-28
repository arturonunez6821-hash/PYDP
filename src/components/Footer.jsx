import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin, Award } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-secondary text-white mt-20 border-t-4 border-primary">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
              Yeguada de Plata
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Especialistas en la cría y selección de caballos de Pura Raza Española (PRE). Tradición, nobleza y excelencia ecuestre.
            </p>
            <div className="flex items-center gap-3 text-primary">
              <Award className="h-8 w-8" />
              <span className="text-sm font-medium uppercase tracking-wider">Certificación PRE Oficial</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>Enlaces Rápidos</h4>
            <div className="flex flex-col gap-3">
              {['Inicio', 'Sementales', 'Yeguas', 'Hijos', 'Sobre PRE', 'Servicios', 'Contacto'].map((item) => (
                <Link 
                  key={item}
                  to={item === 'Inicio' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} 
                  className="text-sm text-white/70 hover:text-primary transition-colors duration-300 flex items-center gap-2"
                >
                  <span className="h-1 w-1 bg-primary rounded-full"></span>
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>Contacto</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 text-sm text-white/70">
                <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p>+34 123 456 789</p>
                  <p className="text-xs mt-1">Lunes a Viernes, 9:00 - 18:00</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:info@yeguadadeplata.es" className="hover:text-primary transition-colors">info@yeguadadeplata.es</a>
              </div>
              <div className="flex items-start gap-3 text-sm text-white/70">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p>Finca La Plata, km 12<br/>Sevilla, Andalucía, España</p>
              </div>
            </div>
          </div>

          {/* Social Media & WhatsApp */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>Conecta con Nosotros</h4>
            <div className="flex gap-4 mb-8">
              <a href="#" className="bg-white/5 p-3 rounded-full text-white/70 hover:bg-primary hover:text-secondary transition-all duration-300" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/5 p-3 rounded-full text-white/70 hover:bg-primary hover:text-secondary transition-all duration-300" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
            <a 
              href="https://wa.me/34123456789" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-all duration-300"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} Yeguada de Plata. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <Link to="#" className="hover:text-primary transition-colors duration-300">Política de Privacidad</Link>
            <Link to="#" className="hover:text-primary transition-colors duration-300">Aviso Legal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;