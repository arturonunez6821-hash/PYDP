import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HorseCard from '@/components/HorseCard.jsx';
import HorseDetailModal from '@/components/HorseDetailModal.jsx';

const yeguasData = [
  {
    id: 1,
    name: 'Reina de Plata',
    age: 8,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1601726429844-acd8b1385972',
    color: 'Torda',
    height: '1.62m',
    badge: 'Yegua Madre',
    description: 'Excepcional yegua de vientre, transmitiendo gran alzada y movimientos amplios a sus productos.',
    sire: 'Armas Tarugo',
    dam: 'Sevillana XX',
  },
  {
    id: 2,
    name: 'Duquesa',
    age: 6,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1613437190836-d59585104264',
    color: 'Castaña',
    height: '1.60m',
    description: 'Yegua con gran nobleza y aptitud para la doma, actualmente compaginando deporte y reproducción.',
    sire: 'Remache',
    dam: 'Bailaora',
  }
];

function YeguasPage() {
  const [selectedHorse, setSelectedHorse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>Yeguas PRE | Yeguada de Plata</title>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <section className="bg-secondary text-white py-20 border-b-4 border-primary">
            <div className="container-custom text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                Nuestras Yeguas
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                El pilar fundamental de nuestra ganadería. Madres de campeones.
              </p>
            </div>
          </section>
          <section className="py-16">
            <div className="container-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {yeguasData.map((horse) => (
                  <HorseCard key={horse.id} horse={horse} onViewDetails={(h) => { setSelectedHorse(h); setIsModalOpen(true); }} />
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
      <HorseDetailModal horse={selectedHorse} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

export default YeguasPage;