import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HorseCard from '@/components/HorseCard.jsx';
import HorseDetailModal from '@/components/HorseDetailModal.jsx';

const hijosData = [
  {
    id: 1,
    name: 'Lucero de Plata',
    age: 2,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499076999737-cdd2e14e08d2',
    color: 'Tordo',
    badge: 'Potro Promesa',
    description: 'Potro con gran proyección para doma clásica. Excelentes aplomos y carácter.',
    sire: 'Conquistador',
    dam: 'Reina de Plata',
    pedigreeUrl: '/pedigrees/conquistador.pdf'
  },
  {
    id: 2,
    name: 'Valerosa',
    age: 3,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1680108790814-d19fb8eb4b2c',
    color: 'Castaño',
    description: 'Potranca con movimientos elevados y gran nobleza.',
    sire: 'Diamante',
    dam: 'Bailaora',
    pedigreeUrl: '/pedigrees/diamante.pdf'
  },
  {
    id: 3,
    name: 'Soberano del Viento',
    age: 1,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1545780699-605328d5e41b',
    color: 'Negro',
    badge: 'Destacado',
    description: 'Excelente morfología y capa negra limpia.',
    sire: 'Fuego',
    dam: 'Sombra',
    pedigreeUrl: '/pedigrees/fuego.pdf'
  }
];

function HijosPage() {
  const [selectedHorse, setSelectedHorse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>Potros y Potrancas | Yeguada de Plata</title>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <section className="bg-secondary text-white py-20 border-b-4 border-primary">
            <div className="container-custom text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                Nuestros Potros
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                El futuro de la raza. Productos de nuestra cuidada selección genética.
              </p>
            </div>
          </section>
          <section className="py-16">
            <div className="container-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {hijosData.map((horse) => (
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

export default HijosPage;