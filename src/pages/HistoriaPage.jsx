import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Heart, Shield, Milestone, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent } from '@/components/ui/card';

const ValoresData = [
  {
    icon: <Heart className="w-8 h-8 text-primary" />,
    title: 'Pasión por la Raza',
    description: 'El amor al Caballo de Pura Raza Española es el motor que impulsa cada decisión en nuestra yeguada.'
  },
  {
    icon: <Shield className="w-8 h-8 text-primary" />,
    title: 'Genética de Excelencia',
    description: 'Preservamos y mejoramos las líneas más contrastadas para garantizar funcionalidad, belleza y nobleza.'
  },
  {
    icon: <Award className="w-8 h-8 text-primary" />,
    title: 'Compromiso Deportivo',
    description: 'Criamos caballos nacidos para el deporte, apostando firmemente por su desarrollo en la Doma Clásica.'
  },
  {
    icon: <Milestone className="w-8 h-8 text-primary" />,
    title: 'Bienestar Animal',
    description: 'Nuestras instalaciones y filosofía de trabajo garantizan un entorno inmejorable para el desarrollo de cada ejemplar.'
  }
];

const HitosData = [
  { year: '1998', title: 'Fundación', description: 'Nace Yeguada de Plata con la adquisición de nuestras primeras tres yeguas fundadoras.' },
  { year: '2005', title: 'Primer Campeón', description: 'Obtenemos nuestro primer premio a nivel nacional en morfología.' },
  { year: '2012', title: 'Nuevas Instalaciones', description: 'Inauguramos nuestra finca actual, diseñada específicamente para el bienestar del PRE.' },
  { year: '2018', title: 'Reconocimiento SICAB', description: 'Nuestros sementales alcanzan las finales del Campeonato del Mundo.' },
  { year: '2023', title: 'Sello de Excelencia', description: 'Logramos la calificación de Yeguada de Élite para Doma Clásica.' }
];

function HistoriaPage() {
  return (
    <>
      <Helmet>
        <title>Nuestra Historia | Yeguada de Plata</title>
        <meta name="description" content="Conozca los orígenes, la evolución y la filosofía de cría de Yeguada de Plata. Dedicados a la excelencia del Pura Raza Española." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow bg-background">
          {/* Hero Section */}
          <section className="relative min-h-[70vh] flex items-center justify-center">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1574066164679-9007b3309188" 
                alt="Caballos PRE en libertad" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-secondary/70 mix-blend-multiply" />
            </div>
            
            <div className="container-custom relative z-10 text-center text-white py-24">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary tracking-tight" style={{ fontFamily: 'Playfair Display, serif', letterSpacing: '-0.02em' }}>
                  Un Legado de Excelencia
                </h1>
                <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed">
                  Más de dos décadas dedicadas en cuerpo y alma a la cría, selección y perfeccionamiento del Caballo de Pura Raza Española.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Orígenes y Fundación (Zig-Zag 1) */}
          <section className="py-24">
            <div className="container-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Fundación y Orígenes</h2>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Donde nace la tradición
                  </h3>
                  <p className="text-muted-foreground text-lg mb-6">
                    Yeguada de Plata fue fundada a finales de los años 90 con un propósito claro: preservar la majestuosidad y la funcionalidad del caballo andaluz. Lo que comenzó como la pasión de una familia se ha transformado en una institución ganadera de referencia.
                  </p>
                  <p className="text-muted-foreground text-lg">
                    A través de una meticulosa selección de nuestras primeras yeguas madres y sementales fundadores, establecimos los cimientos de la línea genética que hoy define a nuestros ejemplares: caballos con "raza", hueso, nobleza y movimientos elevados.
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl"
                >
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1687676627214-559ef759f028" 
                    alt="Orígenes de Yeguada de Plata" 
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </section>

          {/* Especialización y Evolución (Zig-Zag 2) */}
          <section className="py-24 bg-card">
            <div className="container-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="order-2 md:order-1 relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1683594601178-f5a9ac4fc3f4" 
                    alt="Instalaciones de Yeguada de Plata" 
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="order-1 md:order-2"
                >
                  <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Evolución y Especialización</h2>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Comprometidos con el deporte
                  </h3>
                  <p className="text-muted-foreground text-lg mb-6">
                    Con el paso de los años, nuestra visión se fue adaptando a las exigencias de la Doma Clásica moderna sin perder la esencia del PRE. Nuestras instalaciones han evolucionado hasta convertirse en un centro de alto rendimiento.
                  </p>
                  <p className="text-muted-foreground text-lg">
                    Hoy en día, nuestra especialización se centra en la obtención de sementales y yeguas que, no solo destacan en pistas morfológicas, sino que poseen la aptitud y el carácter necesarios para competir al más alto nivel deportivo.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Valores y Misión (Bento Grid Style) */}
          <section className="py-24 bg-secondary text-secondary-foreground">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Misión y Filosofía</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Nuestros Valores Fundamentales
                </h3>
                <p className="text-lg text-white/70">
                  Criar no es solo una actividad; es una responsabilidad con la historia y con el futuro de la raza.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {ValoresData.map((valor, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="bg-white/5 border-primary/20 h-full">
                      <CardContent className="p-8 flex flex-col items-center text-center h-full">
                        <div className="p-4 bg-primary/10 rounded-full mb-6">
                          {valor.icon}
                        </div>
                        <h4 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>{valor.title}</h4>
                        <p className="text-white/70 leading-relaxed">
                          {valor.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Logros e Hitos (Timeline Layout) */}
          <section className="py-24">
            <div className="container-custom max-w-4xl">
              <div className="text-center mb-16">
                <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Reconocimientos</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Logros e Hitos
                </h3>
              </div>

              <div className="space-y-12">
                {HitosData.map((hito, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex flex-col md:flex-row gap-6 md:gap-12 items-start"
                  >
                    <div className="md:w-1/4 flex-shrink-0 flex items-center md:justify-end gap-4">
                      <span className="text-3xl font-extrabold text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>{hito.year}</span>
                      <div className="h-px bg-primary/30 flex-grow md:hidden" />
                    </div>
                    <div className="md:w-3/4 pb-12 md:pb-0 md:border-l-2 md:border-primary/20 md:pl-12 relative">
                      <div className="hidden md:block absolute w-4 h-4 bg-primary rounded-full -left-[9px] top-2" />
                      <h4 className="text-xl font-bold text-foreground mb-3">{hito.title}</h4>
                      <p className="text-muted-foreground text-lg leading-relaxed">{hito.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

        </main>

        <Footer />
      </div>
    </>
  );
}

export default HistoriaPage;