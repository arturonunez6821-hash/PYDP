
import { useState } from 'react';
import pb from '@/lib/pocketbaseClient';
import { toast } from 'sonner';

export function useMediaManagement() {
  const [isLoading, setIsLoading] = useState(false);

  const getFieldPrefix = (collectionName) => {
    if (collectionName.startsWith('sementales')) return 'semental';
    if (collectionName.startsWith('yeguas')) return 'yegua';
    if (collectionName.startsWith('hijos')) return 'hijo';
    return collectionName.split('_')[0];
  };

  const fetchAnimals = async (collectionName) => {
    try {
      const records = await pb.collection(collectionName).getFullList({ $autoCancel: false });
      return records;
    } catch (error) {
      console.warn(`Could not fetch from ${collectionName}:`, error);
      return [];
    }
  };

  const getMediaForAnimal = async (mediaCollection, animalId) => {
    try {
      const prefix = getFieldPrefix(mediaCollection);
      const fieldName = `${prefix}_id`;
      
      const records = await pb.collection(mediaCollection).getFullList({
        filter: `${fieldName} = "${animalId}"`,
        $autoCancel: false
      });
      return records[0] || null;
    } catch (error) {
      console.error(`Error fetching media for ${animalId}:`, error);
      return null;
    }
  };

  const uploadMedia = async (mediaCollection, animalId, animalName, files, type) => {
    setIsLoading(true);
    try {
      const existingRecord = await getMediaForAnimal(mediaCollection, animalId);
      const formData = new FormData();
      
      const prefix = getFieldPrefix(mediaCollection);
      const idField = `${prefix}_id`;
      const nameField = `${prefix}_nombre`;
      
      formData.append(idField, animalId);
      formData.append(nameField, animalName);

      if (type === 'imagenes' || type === 'otros_documentos') {
        for (let file of files) {
          formData.append(type, file);
        }
      } else {
        formData.append(type, files[0]);
      }

      if (existingRecord) {
        await pb.collection(mediaCollection).update(existingRecord.id, formData, { $autoCancel: false });
      } else {
        await pb.collection(mediaCollection).create(formData, { $autoCancel: false });
      }
      
      toast.success('Archivos subidos correctamente');
      return true;
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Error al subir los archivos');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteFile = async (mediaCollection, recordId, fileName, fieldName) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append(`${fieldName}.-`, fileName);
      
      await pb.collection(mediaCollection).update(recordId, formData, { $autoCancel: false });
      toast.success('Archivo eliminado');
      return true;
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Error al eliminar el archivo');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    fetchAnimals,
    getMediaForAnimal,
    uploadMedia,
    deleteFile
  };
}
