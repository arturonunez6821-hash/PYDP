
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Info, FileText, Image as ImageIcon } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';

function HorseCard({ horse, onViewDetails, collectionType = 'sementales' }) {
  const [media, setMedia] = useState(null);
  const [isLoadingMedia, setIsLoadingMedia] = useState(true);

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const mediaCollection = `${collectionType}_media`;
        
        let prefix = collectionType;
        if (collectionType === 'sementales') prefix = 'semental';
        else if (collectionType === 'yeguas') prefix = 'yegua';
        else if (collectionType === 'hijos') prefix = 'hijo';
        
        const idField = `${prefix}_id`;
        
        const records = await pb.collection(mediaCollection).getFullList({
          filter: `${idField} = "${horse.id}"`,
          $autoCancel: false
        });
        
        if (records.length > 0) {
          setMedia(records[0]);
        }
      } catch (error) {
        // Silently fail if media collection doesn't exist or no media found
      } finally {
        setIsLoadingMedia(false);
      }
    };

    fetchMedia();
  }, [horse.id, collectionType]);

  const displayImage = media?.imagenes?.length > 0 
    ? pb.files.getUrl(media, media.imagenes[0]) 
    : horse.image;

  const pedigreeUrl = media?.pedigree_pdf 
    ? pb.files.getUrl(media, media.pedigree_pdf) 
    : horse.pedigreeUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group h-full"
    >
      <Card className="overflow-hidden border-border/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 h-full flex flex-col bg-card">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
          
          {isLoadingMedia ? (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <ImageIcon className="w-8 h-8 animate-pulse opacity-50" />
            </div>
          ) : (
            <img
              src={displayImage}
              alt={horse.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale"
            />
          )}
          
          {horse.badge && (
            <div className="absolute top-4 right-4 z-20 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-lg">
              {horse.badge}
            </div>
          )}
        </div>
        <CardContent className="p-6 flex flex-col flex-grow relative">
          <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
              {horse.name}
            </h3>
            {horse.price && (
              <span className="text-primary font-bold text-lg whitespace-nowrap ml-2">
                {horse.price}
              </span>
            )}
          </div>
          
          <p className="text-primary text-sm font-medium uppercase tracking-wider mb-4">
            {horse.breed || 'Pura Raza Española'}
          </p>
          
          <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-6 flex-grow">
            <div className="text-sm">
              <span className="text-muted-foreground block text-xs uppercase tracking-wider">Edad</span>
              <span className="font-medium text-foreground">{horse.age} {typeof horse.age === 'number' ? 'años' : ''}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground block text-xs uppercase tracking-wider">Capa</span>
              <span className="font-medium text-foreground">{horse.color}</span>
            </div>
            {horse.sire && (
              <div className="text-sm col-span-2">
                <span className="text-muted-foreground block text-xs uppercase tracking-wider">Padre</span>
                <span className="font-medium text-foreground">{horse.sire}</span>
              </div>
            )}
            {horse.height && (
              <div className="text-sm">
                <span className="text-muted-foreground block text-xs uppercase tracking-wider">Alzada</span>
                <span className="font-medium text-foreground">{horse.height}</span>
              </div>
            )}
          </div>
          
          <div className="mt-auto pt-4 border-t border-border/50 flex gap-3">
            {pedigreeUrl && (
              <Button
                variant="outline"
                className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                asChild
              >
                <a href={pedigreeUrl} target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-4 w-4" />
                  Pedigree
                </a>
              </Button>
            )}
            <Button
              onClick={() => onViewDetails({ ...horse, media })}
              variant={pedigreeUrl ? "default" : "outline"}
              className={`flex-1 transition-all duration-300 group-hover:shadow-md ${
                !pedigreeUrl ? 'border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full' : 'bg-primary text-primary-foreground hover:bg-primary/90'
              }`}
            >
              <Info className="mr-2 h-4 w-4" />
              {horse.contactAction ? 'Solicitar Info' : 'Ver Detalles'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default HorseCard;
