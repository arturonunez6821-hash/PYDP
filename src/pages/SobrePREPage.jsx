import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function SobrePREPage() {
  return (
    <>
      <Helmet>
        <title>Sobre el Pura Raza Española | Yeguada de Plata</title>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <section className="bg-secondary text-white py-20 border-b-4 border-primary">
            <div className="container-custom text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                El Pura Raza Española
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                Historia, nobleza y características del caballo de reyes.
              </p>
            </div>
          </section>
          <section className="py-20">
            <div className="container-custom max-w-4xl">
              <div className="prose prose-lg prose-stone mx-auto">
                <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-3xl font-bold text-foreground mb-6">Historia y Origen</h2>
                <p className="text-muted-foreground mb-8">
                  El caballo de Pura Raza Española (PRE), históricamente conocido como caballo andaluz, es una raza equina originaria de la Península Ibérica. Su historia se remonta a tiempos de los romanos, siendo perfeccionado durante el reinado de Felipe II en el siglo XVI.
                </p>
                
                <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-3xl font-bold text-foreground mb-6">Características Morfológicas</h2>
                <ul className="space-y-4 text-muted-foreground mb-8 list-disc pl-6">
                  <li><strong>Cabeza:</strong> Proporcionada, de perfil subconvexo a recto.</li>
                  <li><strong>Cuello:</strong> Ligeramente arqueado y musculoso.</li>
                  <li><strong>Tronco:</strong> Proporcionado y robusto, con pecho amplio.</li>
                  <li><strong>Alzada:</strong> Mínimo 1.54m para machos y 1.52m para hembras.</li>
                </ul>

                <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-3xl font-bold text-foreground mb-6">Temperamento</h2>
                <p className="text-muted-foreground">
                  Destaca por su nobleza, docilidad y facilidad de aprendizaje. Es un caballo colaborador, valiente y con gran capacidad de adaptación, lo que lo hace ideal tanto para la alta escuela como para el jinete aficionado.
                </p>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default SobrePREPage;