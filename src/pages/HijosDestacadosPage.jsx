import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HorseCard from '@/components/HorseCard.jsx';
import HorseDetailModal from '@/components/HorseDetailModal.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Filter, X } from 'lucide-react';

const hijosDestacadosData = [
  {
    id: 1,
    name: 'Altanero de Plata',
    age: 4,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1613437190836-d59585104264',
    color: 'Castaño',
    height: '1.67m',
    badge: 'Campeón Joven',
    sire: 'Conquistador',
    dam: 'Reina Victoria',
    paternalGrandsire: 'Educado X',
    maternalGrandsire: 'Ermitaño III',
    pedigreeUrl: '/pedigrees/conquistador.pdf',
    characteristics: 'Excelente morfología, gran amplitud de movimientos y un temperamento colaborador ideal para la doma.',
    achievements: ['Campeón Joven SICAB 2024'],
    description: 'Potro destacado de nuestra yeguada que heredó la fuerza y estructura de su padre Conquistador y la elegancia de su línea materna.'
  },
  {
    id: 2,
    name: 'Valerosa',
    age: 3,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1680108790814-d19fb8eb4b2c',
    color: 'Tordo',
    height: '1.62m',
    sire: 'Diamante',
    dam: 'Bailaora',
    paternalGrandsire: 'Fuego de Cárdenas',
    maternalGrandsire: 'Levitón',
    pedigreeUrl: '/pedigrees/diamante.pdf',
    characteristics: 'Yegua con líneas muy femeninas, cuello afinado y movimientos fluidos y rectos.',
    description: 'Una de las mejores potras nacidas en la finca. Diamante transmite siempre una cara expresiva y un dorso fuerte.'
  },
  {
    id: 3,
    name: 'Soberano del Viento',
    age: 5,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1545780699-605328d5e41b',
    color: 'Negro',
    height: '1.69m',
    badge: 'Promesa Doma',
    sire: 'Fuego',
    dam: 'Sombra',
    paternalGrandsire: 'Nero II',
    maternalGrandsire: 'Boceto',
    pedigreeUrl: '/pedigrees/fuego.pdf',
    characteristics: 'Talla excepcional, capa negra limpia y unos aires espectaculares para la alta competición.',
    achievements: ['Finalista Pruebas de Selección de Caballos Jóvenes'],
    description: 'Soberano es la viva imagen de su padre Fuego, con una presencia imponente en la pista y una facilidad nata para la reunión.'
  },
  {
    id: 4,
    name: 'Imperiosa',
    age: 2,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1693500897543-e8427a6b96c7',
    color: 'Tordo',
    height: '1.60m',
    sire: 'Conquistador',
    dam: 'Duquesa II',
    pedigreeUrl: '/pedigrees/conquistador.pdf',
    characteristics: 'Nobleza extrema y movimientos elevados.',
    description: 'A pesar de su juventud, Imperiosa muestra ya la amplitud de movimientos que caracteriza a la línea de Conquistador.'
  },
  {
    id: 5,
    name: 'Faraón de Plata',
    age: 6,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1626712788975-83c62d33a5ea',
    color: 'Bayo',
    height: '1.66m',
    sire: 'Diamante',
    dam: 'Luz de Luna',
    pedigreeUrl: '/pedigrees/diamante.pdf',
    characteristics: 'Capa diluida excepcional, gran belleza y equilibrio morfofuncional.',
    description: 'Un hijo de Diamante que aporta el color deseado sin perder un ápice de la raza y funcionalidad del PRE.'
  },
  {
    id: 6,
    name: 'Gala de Fuego',
    age: 4,
    breed: 'Pura Raza Española',
    image: 'https://images.unsplash.com/photo-1689890629682-473d88f7918b',
    color: 'Negro',
    height: '1.64m',
    badge: 'Futura Madre',
    sire: 'Fuego',
    dam: 'Cartujana',
    pedigreeUrl: '/pedigrees/fuego.pdf',
    characteristics: 'Fuerza, hueso y una grupa potente. Temperamento dulce y receptivo.',
    description: 'Destinada a ser una de nuestras yeguas reproductoras estrella, heredando de Fuego su inmejorable carácter.'
  }
];

function HijosDestacadosPage() {
  const [selectedHorse, setSelectedHorse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterSire, setFilterSire] = useState('all');

  const filteredHorses = hijosDestacadosData.filter(horse => {
    if (filterSire !== 'all' && horse.sire !== filterSire) return false;
    return true;
  });

  const handleResetFilters = () => {
    setFilterSire('all');
  };

  return (
    <>
      <Helmet>
        <title>Hijos Destacados | Yeguada de Plata</title>
        <meta name="description" content="Descubra la descendencia de nuestros sementales élite: Conquistador, Diamante y Fuego." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow bg-background">
          <section className="bg-secondary text-white py-20 border-b-4 border-primary">
            <div className="container-custom text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                Hijos Destacados
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                El legado de nuestros mejores sementales. Una muestra de la genética y calidad que transmite Yeguada de Plata.
              </p>
            </div>
          </section>

          <section className="py-16">
            <div className="container-custom">
              {/* Filter Bar */}
              <div className="bg-card border border-border rounded-xl p-4 mb-8 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-2 text-primary font-medium">
                  <Filter className="h-5 w-5" />
                  <span>Filtrar Descendencia</span>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto flex-grow justify-end">
                  <Select value={filterSire} onValueChange={setFilterSire}>
                    <SelectTrigger className="w-full sm:w-[220px] bg-background">
                      <SelectValue placeholder="Padre / Semental" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los sementales</SelectItem>
                      <SelectItem value="Conquistador">Conquistador</SelectItem>
                      <SelectItem value="Diamante">Diamante</SelectItem>
                      <SelectItem value="Fuego">Fuego</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button 
                    variant="ghost" 
                    onClick={handleResetFilters}
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Limpiar
                  </Button>
                </div>
              </div>

              {/* Grid */}
              {filteredHorses.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-xl border border-border">
                  <p className="text-muted-foreground text-lg">No se encontraron hijos con los filtros seleccionados.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredHorses.map((horse) => (
                    <HorseCard
                      key={horse.id}
                      horse={horse}
                      onViewDetails={(h) => {
                        setSelectedHorse(h);
                        setIsModalOpen(true);
                      }}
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

export default HijosDestacadosPage;