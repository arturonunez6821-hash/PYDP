import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Shield, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import TestimonialsCarousel from '@/components/TestimonialsCarousel.jsx';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>Yeguada de Plata | Especialistas en Pura Raza Española</title>
        <meta name="description" content="Criadores de caballos de Pura Raza Española (PRE) con tradición y excelencia. Descubra nuestros sementales de élite." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Epic Hero Section */}
        <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-secondary">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://yeguadatorreluna.com/images/SEMENTALES/GARBO_TORRELUNA/GARBO_TORRELUNA_11.jpg" 
              alt="Semental PRE majestuoso" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/40 to-secondary" />
          </div>

          <div className="container-custom relative z-10 text-center text-white pt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm md:text-base mb-6 block">
                Tradición & Excelencia
              </span>
              <h1
                className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight text-white"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Yeguada de Plata
              </h1>
              <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed text-white/80 font-light">
                Especialistas en la cría y selección de sementales de Pura Raza Española. 
                Donde la nobleza se encuentra con la perfección.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/sementales">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 text-lg px-10 py-6 rounded-none border border-primary"
                  >
                    Conoce Nuestros Sementales
                  </Button>
                </Link>
                <Link to="/sobre-pre">
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent text-white border-white/50 hover:bg-white/10 transition-all duration-300 text-lg px-10 py-6 rounded-none"
                  >
                    Descubre la Raza
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-24 bg-background">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                El Estándar de la Excelencia
              </h2>
              <div className="h-1 w-24 bg-primary mx-auto mb-6"></div>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Nuestra dedicación a la raza PRE se refleja en cada aspecto de nuestra yeguada.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="md:col-span-2 bg-card p-10 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <Award className="h-12 w-12 text-primary mb-6" />
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Genética Superior</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Seleccionamos rigurosamente nuestras líneas de sangre, priorizando la funcionalidad, la morfología clásica del PRE y un temperamento noble. Nuestros sementales provienen de las estirpes más laureadas de España.
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                className="bg-secondary text-secondary-foreground p-10 rounded-2xl shadow-lg"
              >
                <Shield className="h-12 w-12 text-primary mb-6" />
                <h3 className="text-2xl font-bold mb-4 text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Garantía Oficial</h3>
                <p className="text-white/70 leading-relaxed">
                  Todos nuestros ejemplares están inscritos en el Libro Genealógico del PRE (ANCCE), garantizando su pureza y origen.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-card border-y border-border">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                Lo Que Dicen Nuestros Clientes
              </h2>
              <div className="h-1 w-24 bg-primary mx-auto"></div>
            </div>
            <TestimonialsCarousel />
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;