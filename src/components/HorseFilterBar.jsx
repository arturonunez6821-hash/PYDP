import React from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Filter, X } from 'lucide-react';

function HorseFilterBar({ filters, setFilters, onReset }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 mb-8 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
      <div className="flex items-center gap-2 text-primary font-medium">
        <Filter className="h-5 w-5" />
        <span>Filtrar Ejemplares</span>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto flex-grow justify-end">
        <Select value={filters.color} onValueChange={(val) => setFilters({ ...filters, color: val })}>
          <SelectTrigger className="w-full sm:w-[180px] bg-background">
            <SelectValue placeholder="Capa / Color" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las capas</SelectItem>
            <SelectItem value="Tordo">Tordo</SelectItem>
            <SelectItem value="Castaño">Castaño</SelectItem>
            <SelectItem value="Negro">Negro</SelectItem>
            <SelectItem value="Bayo">Bayo</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filters.specialization} onValueChange={(val) => setFilters({ ...filters, specialization: val })}>
          <SelectTrigger className="w-full sm:w-[180px] bg-background">
            <SelectValue placeholder="Especialización" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="Doma Clásica">Doma Clásica</SelectItem>
            <SelectItem value="Morfología">Morfología</SelectItem>
            <SelectItem value="Reproducción">Reproducción</SelectItem>
          </SelectContent>
        </Select>

        <Button 
          variant="ghost" 
          onClick={onReset}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
        >
          <X className="h-4 w-4 mr-2" />
          Limpiar
        </Button>
      </div>
    </div>
  );
}

export default HorseFilterBar;