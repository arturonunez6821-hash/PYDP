import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import HorseCard from '@/components/HorseCard.jsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Filter, X, MapPin } from 'lucide-react';
import { toast } from 'sonner';

const ventasData = [
  {
    id: 1,
    category: 'Caballos',
    name: 'Zafiro de Plata',
    age: 5,
    color: 'Castaño',
    price: '€ 25,000',
    image: 'https://images.unsplash.com/photo-1613437190836-d59585104264',
    sire: 'Conquistador',
    dam: 'Estrella',
    description: 'Caballo joven domado a nivel básico. Excelente actitud para el trabajo y aptitud para doma clásica o paseo de lujo.',
    height: '1.65m'
  },
  {
    id: 2,
    category: 'Yeguas',
    name: 'Danza',
    age: 8,
    color: 'Tordo',
    price: '€ 18,000',
    image: 'https://images.unsplash.com/photo-1680108790814-d19fb8eb4b2c',
    sire: 'Diamante',
    dam: 'Gitana',
    description: 'Yegua de vientre contrastada. Ha dado tres potros de excelente calidad. Se entrega preñada de Fuego.',
    height: '1.61m'
  },
  {
    id: 3,
    category: 'Semen',
    name: 'Semen Fresco - Fuego',
    age: 'N/A',
    color: 'Negro',
    price: '€ 1,200 / dosis',
    image: 'https://images.unsplash.com/photo-1545780699-605328d5e41b',
    sire: 'Fuego',
    description: 'Dosis seminales refrigeradas de nuestro semental Fuego. Garantía de potro vivo. Envíos nacionales e internacionales.',
    pedigreeUrl: '/pedigrees/fuego.pdf'
  },
  {
    id: 4,
    category: 'Caballos',
    name: 'Galante',
    age: 1,
    color: 'Negro',
    price: '€ 12,000',
    image: 'https://images.unsplash.com/photo-1693500897543-e8427a6b96c7',
    sire: 'Fuego',
    dam: 'Cartujana',
    description: 'Potro de destete con gran proyección. Movimientos espectaculares y una capa negra que no destiñe.',
    pedigreeUrl: '/pedigrees/fuego.pdf'
  },
  {
    id: 5,
    category: 'Yeguas',
    name: 'Luz de Luna',
    age: 4,
    color: 'Bayo',
    price: '€ 30,000',
    image: 'https://images.unsplash.com/photo-1626712788975-83c62d33a5ea',
    sire: 'Diamante',
    description: 'Yegua joven de capa baya. Lista para iniciar la doma o pasar a la reproducción. Genética de élite.',
    height: '1.63m'
  },
  {
    id: 6,
    category: 'Semen',
    name: 'Semen Congelado - Conquistador',
    age: 'N/A',
    color: 'Castaño',
    price: '€ 800 / pajuela',
    image: 'https://images.unsplash.com/photo-1689890629682-473d88f7918b',
    sire: 'Conquistador',
    description: 'Semen congelado de alta calidad de Conquistador. Ideal para yeguadas internacionales.',
    pedigreeUrl: '/pedigrees/conquistador.pdf'
  }
];

function VentasPage() {
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredProducts = ventasData.filter(product => {
    if (filterCategory !== 'all' && product.category !== filterCategory) return false;
    return true;
  });

  const handleOpenContact = (product) => {
    setSelectedProduct(product);
    setIsContactModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsContactModalOpen(false);
      toast.success(`Información solicitada sobre ${selectedProduct.name}. Le contactaremos pronto.`);
    }, 1500);
  };

  return (
    <>
      <Helmet>
        <title>Catálogo de Ventas | Yeguada de Plata</title>
        <meta name="description" content="Venta de caballos, yeguas y semen de Pura Raza Española." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow bg-background">
          <section className="bg-secondary text-white py-20 border-b-4 border-primary">
            <div className="container-custom text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                Catálogo de Ventas
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                Adquiera la excelencia. Ejemplares cuidadosamente seleccionados y genética contrastada a su disposición.
              </p>
            </div>
          </section>

          <section className="py-16">
            <div className="container-custom">
              {/* Filter Bar */}
              <div className="bg-card border border-border rounded-xl p-4 mb-8 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-2 text-primary font-medium">
                  <Filter className="h-5 w-5" />
                  <span>Categorías de Venta</span>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto flex-grow justify-end">
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-full sm:w-[220px] bg-background">
                      <SelectValue placeholder="Categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todo el Catálogo</SelectItem>
                      <SelectItem value="Caballos">Caballos / Potros</SelectItem>
                      <SelectItem value="Yeguas">Yeguas</SelectItem>
                      <SelectItem value="Semen">Semen</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button 
                    variant="ghost" 
                    onClick={() => setFilterCategory('all')}
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Limpiar
                  </Button>
                </div>
              </div>

              {/* Grid */}
              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-xl border border-border">
                  <p className="text-muted-foreground text-lg">No hay productos disponibles en esta categoría.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product) => (
                    <HorseCard
                      key={product.id}
                      horse={{...product, contactAction: true}}
                      onViewDetails={handleOpenContact}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>

        <Footer />
      </div>

      {/* Contact Modal */}
      <Dialog open={isContactModalOpen} onOpenChange={setIsContactModalOpen}>
        <DialogContent className="max-w-md bg-background border-primary/20 p-0 overflow-hidden">
          <div className="bg-secondary p-6 text-white border-b border-primary/20">
            <DialogHeader>
              <DialogTitle className="text-2xl text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                Solicitar Información
              </DialogTitle>
              <DialogDescription className="text-white/70">
                Sobre: <span className="font-bold text-white">{selectedProduct?.name}</span> ({selectedProduct?.price})
              </DialogDescription>
            </DialogHeader>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre completo</Label>
              <Input id="name" required className="bg-background" placeholder="Su nombre" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email de contacto</Label>
              <Input id="email" type="email" required className="bg-background" placeholder="su@email.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono (opcional)</Label>
              <Input id="phone" type="tel" className="bg-background" placeholder="+34..." />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">País / Ubicación</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="location" required className="bg-background pl-9" placeholder="¿Dónde reside?" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Mensaje</Label>
              <Textarea 
                id="message" 
                required 
                className="bg-background" 
                rows={3} 
                placeholder="Me gustaría recibir más información, vídeos o agendar una visita..."
                defaultValue={`Hola, estoy interesado/a en ${selectedProduct?.name}. Me gustaría recibir más información.`}
              />
            </div>
            
            <Button type="submit" disabled={isSubmitting} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-4">
              {isSubmitting ? 'Enviando petición...' : 'Enviar Solicitud'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default VentasPage;