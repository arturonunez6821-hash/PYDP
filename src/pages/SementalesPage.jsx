
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HorseCard from '@/components/HorseCard.jsx';
import HorseDetailModal from '@/components/HorseDetailModal.jsx';
import HorseFilterBar from '@/components/HorseFilterBar.jsx';
import { Button } from '@/components/ui/button.jsx';

const sementalesData = [
  {
    id: 1,
    name: 'SF Hindu',
    age: 7,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1682896547367-484bbad90765',
    color: 'Cataña',
    height: '1.75m',
    badge: 'Semental Calificado',
    specialization: 'Doma Clásica',
    description: 'Semental de élite con una morfología impecable y movimientos elevados. Destaca por su nobleza y facilidad para la reunión.',
    sire: 'Educado X',
    dam: 'Reina V',
    paternalGrandsire: 'GENEROSO XXXIII',
    maternalGrandsire: 'NAPOLITANA RAM',
    pedigreeUrl: '/pedigrees/hinduA.pdf'
  },
  {
    id: 2,
    name: 'Garbo Torreluna',
    age: 9,
    breed: 'Pura Raza Española',
    image: 'https://yeguadatorreluna.com/images/SEMENTALES/GARBO_TORRELUNA/GARBO_TORRELUNA_11.jpg',
    color: 'Torda',
    height: '1.69m',
    badge: 'Semental Calificado',
    specialization: 'Morfología',
    description: 'Ejemplar que representa el estándar clásico del PRE. Cuello robusto, perfil subconvexo y grupa potente.',
    achievements: ['Mejor Funcionalidad Campeonato Regional 2023'],
    sire: 'Fuego de Cárdenas',
    dam: 'Duquesa II',
    paternalGrandsire: 'Utrerano VII',
    maternalGrandsire: 'Levitón',
    pedigreeUrl: '/pedigrees/garboT.pdf'
  },
  {
    id: 3,
    name: 'Oro Negro VI',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Negra',
    height: '1.68m',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/oroNegro.pdf'
  },
  {
    id: 4,
    name: 'SF Dardo',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Negra',
    height: '1.56m',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/dardoA.pdf'
  },
  {
    id: 5,
    name: 'Andariego',
    age: 5,
    breed: 'Iberoamericano',
    image: 'https://scontent-qro3-1.xx.fbcdn.net/v/t39.30808-6/471351336_567454802823783_6270506148585643048_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeGo4rxcYouMxr0C7BwkGvvBL5IkLCLWU-UvkiQsItZT5Wdtr66cEHAK-Wl_4daH90BQy8aPsdJdfdmEh7OALgnA&_nc_ohc=lYCQ86LrNhQQ7kNvwHJbNC_&_nc_oc=Ado6oZbl6pEWRVzOfW4YZUVPXnL1FfC6z8bwljToTJcKF6hDzn9E6FQ6-N0l9PY1HOg&_nc_zt=23&_nc_ht=scontent-qro3-1.xx&_nc_gid=qw7disGk0kai21W48M18vQ&_nc_ss=7b2a8&oh=00_Af13g3cxXxDeBy2fLt6RtfI5eK5LU8SO1fuKFnWv_tAeSw&oe=69F5E2A4',
    color: 'Rosillo',
    height: '1.52m',
    badge: 'Semental Calificado',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/andariego.pdf'
  },
  {
    id: 6,
    name: 'Ibio MAC',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Torda',
    height: '1.70m',
    badge: 'Joven Promesa',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/ibioM.pdf'
  },
  {
    id: 7,
    name: 'Rubio de Plata',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Bayo Lobo',
    height: '1.70m',
    badge: 'Joven Promesa',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/rubioA.pdf'
  },
  {
    id: 8,
    name: 'Poeta',
    age: 5,
    breed: 'Costa Rica',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Pendiente',
    height: '1.52m',
    badge: 'Semental Calificado',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/poeta.pdf'
  },
  {
    id: 9,
    name: 'Nazareno RH',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Torda',
    height: '1.80m',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/nazareno-rh.pdf'
  },
  {
    id: 10,
    name: 'Barquillero de Plata',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Tordillo',
    height: '1.65m',
    badge: 'Semental Calificado',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/barquillero-de-plata.pdf'
  },
  {
    id: 11,
    name: 'Huazteco CAZ',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Torda',
    height: '1.73m',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/huazteco-caz.pdf'
  },
  {
    id: 12,
    name: 'Maximo GG de Plata',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Negra',
    height: '1.67m',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/maximo-gg-de-plata.pdf'
  },
  {
    id: 13,
    name: 'Quitasueños de Viñuela',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Isabelo',
    height: '1.62m',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/quitasuenos-de-vinuela.pdf'
  },
  {
    id: 14,
    name: 'Seductor JL',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1499190263783-18a53a561660',
    color: 'Palomino',
    height: '1.63m',
    specialization: 'Reproducción',
    description: 'Joven semental de capa negra limpia, transmitiendo hueso, talla y un carácter excepcional a sus crías.',
    sire: 'Nero II',
    dam: 'Sombra',
    paternalGrandsire: 'Boceto',
    maternalGrandsire: 'Digital',
    pedigreeUrl: '/pedigrees/seductor-jl.pdf'
  }
];

function SementalesPage() {
  const [selectedHorse, setSelectedHorse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({ color: 'all', specialization: 'all' });

  const handleViewDetails = (horse) => {
    setSelectedHorse(horse);
    setIsModalOpen(true);
  };

  const handleResetFilters = () => {
    setFilters({ color: 'all', specialization: 'all' });
  };

  const filteredHorses = sementalesData.filter(horse => {
    if (filters.color !== 'all' && horse.color !== filters.color) return false;
    if (filters.specialization !== 'all' && horse.specialization !== filters.specialization) return false;
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Sementales PRE | Yeguada de Plata</title>
        <meta name="description" content="Catálogo de sementales de Pura Raza Española. Ejemplares calificados para reproducción y deporte." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow bg-background">
          {/* Page Header */}
          <section className="bg-secondary text-white py-20 border-b-4 border-primary">
            <div className="container-custom text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                Nuestros Sementales
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                La máxima expresión de la Pura Raza Española. Sementales seleccionados por su genética, morfología y funcionalidad.
              </p>
            </div>
          </section>

          <section className="py-16">
            <div className="container-custom">
              <HorseFilterBar filters={filters} setFilters={setFilters} onReset={handleResetFilters} />

              {filteredHorses.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-xl border border-border">
                  <p className="text-muted-foreground text-lg">No se encontraron ejemplares con los filtros seleccionados.</p>
                  <Button variant="link" onClick={handleResetFilters} className="text-primary mt-2">Limpiar filtros</Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredHorses.map((horse) => (
                    <HorseCard
                      key={horse.id}
                      horse={horse}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>

        <Footer />
      </div>

      <HorseDetailModal
        horse={selectedHorse}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

export default SementalesPage;
