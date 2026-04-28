
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage.jsx';
import SementalesPage from './pages/SementalesPage.jsx';
import YeguasPage from './pages/YeguasPage.jsx';
import HijosPage from './pages/HijosPage.jsx';
import VentasPage from './pages/VentasPage.jsx';
import SobrePREPage from './pages/SobrePREPage.jsx';
import HistoriaPage from './pages/HistoriaPage.jsx';
import ServiciosPage from './pages/ServiciosPage.jsx';
import ContactoPage from './pages/ContactoPage.jsx';
import MediaManagementPage from './pages/MediaManagementPage.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sementales" element={<SementalesPage />} />
        <Route path="/yeguas" element={<YeguasPage />} />
        <Route path="/hijos" element={<HijosPage />} />
        <Route path="/ventas" element={<VentasPage />} />
        <Route path="/sobre-pre" element={<SobrePREPage />} />
        <Route path="/historia" element={<HistoriaPage />} />
        <Route path="/servicios" element={<ServiciosPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/admin/media" element={<MediaManagementPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster position="top-center" />
    </Router>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          404
        </h1>
        <p className="text-xl text-muted-foreground mb-8">Página no encontrada</p>
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-all duration-200"
        >
          Volver al inicio
        </a>
      </div>
    </div>
  );
}

export default App;
