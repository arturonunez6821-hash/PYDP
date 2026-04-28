import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      // Store in localStorage
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      const newSubmission = {
        ...data,
        timestamp: new Date().toISOString(),
        id: Date.now()
      };
      submissions.push(newSubmission);
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));

      toast.success('Mensaje enviado correctamente');
      reset();
    } catch (error) {
      toast.error('Error al enviar el mensaje. Por favor, inténtelo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="name" className="text-sm font-medium">
          Nombre completo
        </Label>
        <Input
          id="name"
          type="text"
          {...register('name', { required: 'El nombre es obligatorio' })}
          className="mt-1.5 text-foreground"
          placeholder="Juan García"
        />
        {errors.name && (
          <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="email" className="text-sm font-medium">
          Correo electrónico
        </Label>
        <Input
          id="email"
          type="email"
          {...register('email', {
            required: 'El correo electrónico es obligatorio',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Correo electrónico inválido'
            }
          })}
          className="mt-1.5 text-foreground"
          placeholder="juan@ejemplo.com"
        />
        {errors.email && (
          <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="phone" className="text-sm font-medium">
          Teléfono
        </Label>
        <Input
          id="phone"
          type="tel"
          {...register('phone', { required: 'El teléfono es obligatorio' })}
          className="mt-1.5 text-foreground"
          placeholder="+34 123 456 789"
        />
        {errors.phone && (
          <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="inquiryType" className="text-sm font-medium">
          Tipo de consulta
        </Label>
        <Select
          onValueChange={(value) => setValue('inquiryType', value)}
          {...register('inquiryType', { required: 'Seleccione un tipo de consulta' })}
        >
          <SelectTrigger className="mt-1.5">
            <SelectValue placeholder="Seleccione una opción" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="compra">Compra de caballo</SelectItem>
            <SelectItem value="visita">Solicitar visita</SelectItem>
            <SelectItem value="informacion">Información general</SelectItem>
            <SelectItem value="otro">Otro</SelectItem>
          </SelectContent>
        </Select>
        {errors.inquiryType && (
          <p className="text-sm text-destructive mt-1">{errors.inquiryType.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="message" className="text-sm font-medium">
          Mensaje
        </Label>
        <Textarea
          id="message"
          {...register('message', {
            required: 'El mensaje es obligatorio',
            minLength: {
              value: 10,
              message: 'El mensaje debe tener al menos 10 caracteres'
            }
          })}
          className="mt-1.5 min-h-[150px] text-foreground"
          placeholder="Escriba su mensaje aquí..."
        />
        {errors.message && (
          <p className="text-sm text-destructive mt-1">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98]"
      >
        {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
      </Button>
    </form>
  );
}

export default ContactForm;