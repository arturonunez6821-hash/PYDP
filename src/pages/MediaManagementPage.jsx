
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useMediaManagement } from '@/hooks/useMediaManagement.js';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Upload, Trash2, FileText, Image as ImageIcon } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';

// Fallback data if collections are empty
const fallbackData = {
  sementales: [
    { id: '1', name: 'SF Hindu' },
    { id: '2', name: 'Garbo Torreluna' },
    { id: '3', name: 'Oro Negro VI' }
  ],
  yeguas: [
    { id: '1', name: 'Reina de Plata' },
    { id: '2', name: 'Duquesa' }
  ],
  hijos: [
    { id: '1', name: 'Lucero de Plata' },
    { id: '2', name: 'Valerosa' }
  ]
};

function MediaManagementPage() {
  const { isLoading, fetchAnimals, getMediaForAnimal, uploadMedia, deleteFile } = useMediaManagement();
  const [activeTab, setActiveTab] = useState('sementales');
  const [animals, setAnimals] = useState([]);
  const [selectedAnimal, setSelectedAnimal] = useState('');
  const [currentMedia, setCurrentMedia] = useState(null);

  const [imageFiles, setImageFiles] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [docFiles, setDocFiles] = useState(null);

  useEffect(() => {
    loadAnimals(activeTab);
    setSelectedAnimal('');
    setCurrentMedia(null);
  }, [activeTab]);

  useEffect(() => {
    if (selectedAnimal) {
      loadMedia(selectedAnimal);
    } else {
      setCurrentMedia(null);
    }
  }, [selectedAnimal]);

  const loadAnimals = async (type) => {
    // In a real app, fetch from actual collections. Using fallback for demo if empty.
    const data = await fetchAnimals(type);
    setAnimals(data.length > 0 ? data : fallbackData[type]);
  };

  const loadMedia = async (animalId) => {
    const media = await getMediaForAnimal(`${activeTab}_media`, animalId);
    setCurrentMedia(media);
  };

  const handleUpload = async (type, files) => {
    if (!selectedAnimal || !files || files.length === 0) return;
    
    const animal = animals.find(a => a.id === selectedAnimal);
    const success = await uploadMedia(`${activeTab}_media`, selectedAnimal, animal.name || animal.nombre, files, type);
    
    if (success) {
      loadMedia(selectedAnimal);
      // Reset inputs
      if (type === 'imagenes') setImageFiles(null);
      if (type === 'pedigree_pdf') setPdfFile(null);
      if (type === 'otros_documentos') setDocFiles(null);
      
      // Reset file inputs manually
      document.getElementById(`upload-${type}`).value = '';
    }
  };

  const handleDelete = async (fileName, fieldName) => {
    if (!currentMedia) return;
    const success = await deleteFile(`${activeTab}_media`, currentMedia.id, fileName, fieldName);
    if (success) {
      loadMedia(selectedAnimal);
    }
  };

  return (
    <>
      <Helmet>
        <title>Gestión de Medios | Yeguada de Plata</title>
      </Helmet>
      <div className="min-h-screen flex flex-col bg-muted/30">
        <Header />
        
        <main className="flex-grow container-custom py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
              Gestión de Medios
            </h1>
            <p className="text-muted-foreground mt-2">
              Administra las imágenes y documentos de los ejemplares.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="sementales">Sementales</TabsTrigger>
              <TabsTrigger value="yeguas">Yeguas</TabsTrigger>
              <TabsTrigger value="hijos">Hijos</TabsTrigger>
            </TabsList>

            <Card>
              <CardHeader>
                <CardTitle className="capitalize">{activeTab}</CardTitle>
                <CardDescription>Selecciona un ejemplar para gestionar sus archivos.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                
                <div className="max-w-md">
                  <Label className="mb-2 block">Seleccionar Ejemplar</Label>
                  <Select value={selectedAnimal} onValueChange={setSelectedAnimal}>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="Seleccione..." />
                    </SelectTrigger>
                    <SelectContent>
                      {animals.map(animal => (
                        <SelectItem key={animal.id} value={animal.id}>
                          {animal.name || animal.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedAnimal && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6 border-t border-border">
                    
                    {/* Imágenes */}
                    <div className="space-y-4">
                      <h3 className="font-semibold flex items-center gap-2">
                        <ImageIcon className="w-4 h-4 text-primary" /> Imágenes (JPG, PNG)
                      </h3>
                      <div className="flex gap-2">
                        <Input 
                          id="upload-imagenes"
                          type="file" 
                          accept="image/jpeg, image/png" 
                          multiple 
                          onChange={(e) => setImageFiles(e.target.files)}
                          className="bg-background cursor-pointer"
                        />
                        <Button 
                          onClick={() => handleUpload('imagenes', imageFiles)}
                          disabled={!imageFiles || isLoading}
                        >
                          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        </Button>
                      </div>
                      
                      <div className="space-y-2 mt-4">
                        {currentMedia?.imagenes?.map((img, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 bg-background rounded border border-border text-sm">
                            <span className="truncate max-w-[200px]">{img}</span>
                            <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(img, 'imagenes')}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pedigree PDF */}
                    <div className="space-y-4">
                      <h3 className="font-semibold flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary" /> Pedigree (PDF)
                      </h3>
                      <div className="flex gap-2">
                        <Input 
                          id="upload-pedigree_pdf"
                          type="file" 
                          accept="application/pdf" 
                          onChange={(e) => setPdfFile(e.target.files)}
                          className="bg-background cursor-pointer"
                        />
                        <Button 
                          onClick={() => handleUpload('pedigree_pdf', pdfFile)}
                          disabled={!pdfFile || isLoading}
                        >
                          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        </Button>
                      </div>
                      
                      <div className="space-y-2 mt-4">
                        {currentMedia?.pedigree_pdf && (
                          <div className="flex items-center justify-between p-2 bg-background rounded border border-border text-sm">
                            <span className="truncate max-w-[200px]">{currentMedia.pedigree_pdf}</span>
                            <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(currentMedia.pedigree_pdf, 'pedigree_pdf')}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Otros Documentos */}
                    <div className="space-y-4">
                      <h3 className="font-semibold flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary" /> Otros Docs (PDF, DOC)
                      </h3>
                      <div className="flex gap-2">
                        <Input 
                          id="upload-otros_documentos"
                          type="file" 
                          accept=".pdf,.doc,.docx" 
                          multiple 
                          onChange={(e) => setDocFiles(e.target.files)}
                          className="bg-background cursor-pointer"
                        />
                        <Button 
                          onClick={() => handleUpload('otros_documentos', docFiles)}
                          disabled={!docFiles || isLoading}
                        >
                          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        </Button>
                      </div>
                      
                      <div className="space-y-2 mt-4">
                        {currentMedia?.otros_documentos?.map((doc, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 bg-background rounded border border-border text-sm">
                            <span className="truncate max-w-[200px]">{doc}</span>
                            <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(doc, 'otros_documentos')}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}
              </CardContent>
            </Card>
          </Tabs>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default MediaManagementPage;
