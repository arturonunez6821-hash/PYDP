
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Award, Activity, Info, GitMerge, FileText, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';

function HorseDetailModal({ horse, isOpen, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!horse) return null;

  const media = horse.media;
  const images = media?.imagenes?.length > 0 
    ? media.imagenes.map(img => pb.files.getUrl(media, img))
    : [horse.image];

  const pedigreeUrl = media?.pedigree_pdf 
    ? pb.files.getUrl(media, media.pedigree_pdf) 
    : horse.pedigreeUrl;

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 bg-background border-primary/20">
        <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border p-6 flex justify-between items-center">
          <DialogHeader className="p-0 m-0">
            <DialogTitle className="text-3xl text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
              {horse.name}
            </DialogTitle>
            <DialogDescription className="text-sm uppercase tracking-wider text-muted-foreground">
              {horse.breed || 'Pura Raza Española'} • {horse.color}
            </DialogDescription>
          </DialogHeader>
        </div>
        
        <div className="p-6 space-y-8">
          {/* Hero Image Gallery */}
          <div className="aspect-[21/9] overflow-hidden rounded-xl shadow-lg relative group bg-muted">
            <img
              src={images[currentImageIndex]}
              alt={`${horse.name} - Imagen ${currentImageIndex + 1}`}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            
            {images.length > 1 && (
              <>
                <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70">
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, idx) => (
                    <div key={idx} className={`w-2 h-2 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`} />
                  ))}
                </div>
              </>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent flex items-end p-6 pointer-events-none">
              <div className="text-white flex gap-6">
                <div>
                  <span className="block text-xs uppercase tracking-wider text-white/70">Edad</span>
                  <span className="text-xl font-semibold">{horse.age} años</span>
                </div>
                {horse.height && (
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-white/70">Alzada</span>
                    <span className="text-xl font-semibold">{horse.height}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Main Info */}
            <div className="md:col-span-2 space-y-8">
              <section>
                <h4 className="flex items-center gap-2 text-xl font-semibold mb-4 text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <Info className="h-5 w-5 text-primary" />
                  Descripción
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {horse.description || horse.characteristics || 'Información detallada no disponible en este momento.'}
                </p>
              </section>

              {horse.achievements && (
                <section>
                  <h4 className="flex items-center gap-2 text-xl font-semibold mb-4 text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                    <Award className="h-5 w-5 text-primary" />
                    Palmarés y Logros
                  </h4>
                  <ul className="space-y-2">
                    {horse.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {media?.otros_documentos?.length > 0 && (
                <section>
                  <h4 className="flex items-center gap-2 text-xl font-semibold mb-4 text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                    <FileText className="h-5 w-5 text-primary" />
                    Documentos Adicionales
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {media.otros_documentos.map((doc, idx) => (
                      <a 
                        key={idx} 
                        href={pb.files.getUrl(media, doc)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-colors"
                      >
                        <span className="text-sm font-medium truncate mr-2">{doc}</span>
                        <Download className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                <h4 className="flex items-center gap-2 text-lg font-semibold mb-4 text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <GitMerge className="h-5 w-5 text-primary" />
                  Genealogía
                </h4>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Padre</span>
                    <span className="font-medium text-foreground">{horse.sire || 'No registrado'}</span>
                  </div>
                  <div className="pl-4 border-l-2 border-primary/20">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Abuelo Paterno</span>
                    <span className="text-sm text-foreground">{horse.paternalGrandsire || '-'}</span>
                  </div>
                  <div className="mt-4">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Madre</span>
                    <span className="font-medium text-foreground">{horse.dam || 'No registrada'}</span>
                  </div>
                  <div className="pl-4 border-l-2 border-primary/20">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Abuelo Materno</span>
                    <span className="text-sm text-foreground">{horse.maternalGrandsire || '-'}</span>
                  </div>
                </div>
              </div>

              {horse.sportsRecord && (
                <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                  <h4 className="flex items-center gap-2 text-lg font-semibold mb-4 text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                    <Activity className="h-5 w-5 text-primary" />
                    Registro Deportivo
                  </h4>
                  <p className="text-sm text-muted-foreground">{horse.sportsRecord}</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t border-border p-4 flex justify-end">
          <Button
            onClick={onClose}
            variant="outline"
            className="px-8"
          >
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default HorseDetailModal;
