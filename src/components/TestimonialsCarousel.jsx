import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    id: 1,
    name: "Carlos Mendoza",
    role: "Criador Internacional",
    text: "La calidad genética de los sementales de Yeguada de Plata es indiscutible. Hemos mejorado significativamente nuestra línea de cría gracias a sus ejemplares.",
    rating: 5
  },
  {
    id: 2,
    name: "Elena Valdés",
    role: "Jinete Profesional",
    text: "Adquirí un potro hace tres años y su evolución en doma clásica ha sido espectacular. Tienen un temperamento noble y una predisposición al trabajo excepcional.",
    rating: 5
  },
  {
    id: 3,
    name: "Roberto Silva",
    role: "Propietario",
    text: "El asesoramiento recibido durante el proceso de compra fue inmejorable. Transmiten pasión y un profundo conocimiento de la Pura Raza Española.",
    rating: 5
  }
];

function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative max-w-4xl mx-auto px-12 py-8">
      <Quote className="absolute top-0 left-4 h-16 w-16 text-primary/10 rotate-180" />
      
      <div className="overflow-hidden relative min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex gap-1 mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-xl md:text-2xl text-foreground mb-8 italic leading-relaxed" style={{ fontFamily: 'Playfair Display, serif' }}>
              "{testimonials[currentIndex].text}"
            </p>
            <div>
              <h4 className="font-bold text-foreground uppercase tracking-wider text-sm">{testimonials[currentIndex].name}</h4>
              <p className="text-primary text-sm">{testimonials[currentIndex].role}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none">
        <Button variant="ghost" size="icon" onClick={prev} className="pointer-events-auto rounded-full hover:bg-primary/10 text-primary">
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon" onClick={next} className="pointer-events-auto rounded-full hover:bg-primary/10 text-primary">
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}

export default TestimonialsCarousel;