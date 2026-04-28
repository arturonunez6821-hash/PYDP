import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

function ServiciosPage() {
  return (
    <>
      <Helmet>
        <title>Servicios | Yeguada de Plata</title>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <section className="bg-secondary text-white py-20 border-b-4 border-primary">
            <div className="container-custom text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                Nuestros Servicios
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                Experiencia y profesionalidad al servicio del mundo ecuestre.
              </p>
            </div>
          </section>
          <section className="py-20">
            <div className="container-custom">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="bg-card border-border hover:border-primary transition-colors">
                  <CardHeader>
                    <CardTitle className="text-2xl text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>Reproducción</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">Servicio de cubrición con nuestros sementales calificados. Envío de semen refrigerado a nivel nacional e internacional.</p>
                    <Link to="/contacto">
                      <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">Solicitar Información</Button>
                    </Link>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border hover:border-primary transition-colors">
                  <CardHeader>
                    <CardTitle className="text-2xl text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>Venta de Ejemplares</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">Asesoramiento personalizado en la adquisición de potros, yeguas y sementales PRE adaptados a sus necesidades.</p>
                    <Link to="/contacto">
                      <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">Ver Disponibilidad</Button>
                    </Link>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border hover:border-primary transition-colors">
                  <CardHeader>
                    <CardTitle className="text-2xl text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>Asesoramiento</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">Consultoría ganadera, valoración morfológica y asesoramiento en cruces para mejorar su línea de cría.</p>
                    <Link to="/contacto">
                      <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">Contactar</Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default ServiciosPage;