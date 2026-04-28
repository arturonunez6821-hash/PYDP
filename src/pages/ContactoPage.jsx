import React from 'react';
import { Helmet } from 'react-helmet';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

function ContactoPage() {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Mensaje enviado correctamente. Nos pondremos en contacto pronto.');
      reset();
    } catch (error) {
      toast.error('Error al enviar el mensaje.');
    }
  };

  return (
    <>
      <Helmet>
        <title>Contacto | Yeguada de Plata</title>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <section className="bg-secondary text-white py-20 border-b-4 border-primary">
            <div className="container-custom text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>
                Contacto
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto font-light">
                Estamos a su disposición para cualquier consulta sobre nuestros ejemplares o servicios.
              </p>
            </div>
          </section>

          <section className="py-20">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Form */}
                <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
                  <h2 className="text-3xl font-bold mb-8 text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>Envíenos un mensaje</h2>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre completo</Label>
                        <Input id="name" {...register('name', { required: 'Requerido' })} className="bg-background" />
                        {errors.name && <span className="text-xs text-destructive">{errors.name.message}</span>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Teléfono</Label>
                        <Input id="phone" {...register('phone', { required: 'Requerido' })} className="bg-background" />
                        {errors.phone && <span className="text-xs text-destructive">{errors.phone.message}</span>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" {...register('email', { required: 'Requerido' })} className="bg-background" />
                      {errors.email && <span className="text-xs text-destructive">{errors.email.message}</span>}
                    </div>

                    <div className="space-y-2">
                      <Label>Tipo de Consulta</Label>
                      <Select onValueChange={(val) => setValue('service', val)} {...register('service', { required: 'Seleccione una opción' })}>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Seleccione un servicio" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="monta">Servicio de Monta / Semen</SelectItem>
                          <SelectItem value="compra">Compra de Ejemplares</SelectItem>
                          <SelectItem value="asesoramiento">Asesoramiento</SelectItem>
                          <SelectItem value="general">Consulta General</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.service && <span className="text-xs text-destructive">{errors.service.message}</span>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Mensaje</Label>
                      <Textarea id="message" rows={5} {...register('message', { required: 'Requerido' })} className="bg-background" />
                      {errors.message && <span className="text-xs text-destructive">{errors.message.message}</span>}
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="whatsapp" onCheckedChange={(checked) => setValue('preferWhatsapp', checked)} />
                      <Label htmlFor="whatsapp" className="text-sm font-normal text-muted-foreground">Prefiero ser contactado por WhatsApp</Label>
                    </div>

                    <Button type="submit" disabled={isSubmitting} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg">
                      {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                    </Button>
                  </form>
                </div>

                {/* Info */}
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold mb-8 text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>Información de Contacto</h2>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-4 rounded-full text-primary">
                          <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground">Ubicación</h4>
                          <p className="text-muted-foreground">Finca La Plata, km 12<br/>41000 Sevilla, Andalucía, España</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-4 rounded-full text-primary">
                          <Phone className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground">Teléfono</h4>
                          <p className="text-muted-foreground">+34 123 456 789</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-4 rounded-full text-primary">
                          <Mail className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground">Email</h4>
                          <p className="text-muted-foreground">info@yeguadadeplata.es</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary text-white p-8 rounded-2xl">
                    <h3 className="text-2xl font-bold mb-4 text-primary" style={{ fontFamily: 'Playfair Display, serif' }}>Atención Inmediata</h3>
                    <p className="text-white/80 mb-6">Para consultas urgentes o solicitar vídeos de nuestros ejemplares, contáctenos directamente vía WhatsApp.</p>
                    <a href="https://wa.me/34123456789" target="_blank" rel="noopener noreferrer">
                      <Button className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white border-none">
                        <MessageCircle className="mr-2 h-5 w-5" />
                        Chat en WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default ContactoPage;