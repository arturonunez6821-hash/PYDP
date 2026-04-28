import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

function HorseModal({ horse, isOpen, onClose }) {
  if (!horse) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl" style={{ fontFamily: 'Playfair Display, serif' }}>
            {horse.name}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Detalles completos de {horse.name}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="aspect-[16/10] overflow-hidden rounded-xl">
            <img
              src={horse.image}
              alt={horse.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-sm text-muted-foreground mb-1">Edad</h4>
              <p className="text-lg">{horse.age} años</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm text-muted-foreground mb-1">Raza</h4>
              <p className="text-lg">{horse.breed}</p>
            </div>
            {horse.color && (
              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-1">Color</h4>
                <p className="text-lg">{horse.color}</p>
              </div>
            )}
            {horse.height && (
              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-1">Altura</h4>
                <p className="text-lg">{horse.height}</p>
              </div>
            )}
            {horse.parents && (
              <div className="md:col-span-2">
                <h4 className="font-semibold text-sm text-muted-foreground mb-1">Parentesco</h4>
                <p className="text-lg">{horse.parents}</p>
              </div>
            )}
          </div>

          {horse.characteristics && (
            <div>
              <h4 className="font-semibold text-sm text-muted-foreground mb-2">Características</h4>
              <p className="leading-relaxed">{horse.characteristics}</p>
            </div>
          )}

          {horse.description && (
            <div>
              <h4 className="font-semibold text-sm text-muted-foreground mb-2">Descripción</h4>
              <p className="leading-relaxed">{horse.description}</p>
            </div>
          )}

          <Button
            onClick={onClose}
            variant="outline"
            className="w-full transition-all duration-200 active:scale-[0.98]"
          >
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default HorseModal;