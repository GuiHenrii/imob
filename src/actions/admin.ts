"use server";

import fs from 'fs/promises';
import path from 'path';
import { Property } from '@/data/properties';
import { revalidatePath } from 'next/cache';

const DB_PATH = path.join(process.cwd(), 'src', 'data', 'properties.json');

export async function getProperties(): Promise<Property[]> {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(data) as Property[];
  } catch (error) {
    console.error("Failed to read properties database", error);
    return [];
  }
}

export async function saveProperty(property: Property): Promise<{ success: boolean; message: string }> {
  try {
    const currentProperties = await getProperties();
    const existingIndex = currentProperties.findIndex(p => p.id === property.id);
    
    if (existingIndex !== -1) {
      currentProperties[existingIndex] = property;
    } else {
      currentProperties.push(property);
    }
    
    await fs.writeFile(DB_PATH, JSON.stringify(currentProperties, null, 2));
    
    // Invalidate the cache to ensure the frontend gets the latest data
    revalidatePath('/');
    revalidatePath('/admin');
    
    return { success: true, message: "Imóvel salvo com sucesso!" };
  } catch (error) {
    console.error("Failed to save property", error);
    return { success: false, message: "Erro ao salvar no banco de dados." };
  }
}

export async function deleteProperty(id: string): Promise<{ success: boolean; message: string }> {
  try {
    const currentProperties = await getProperties();
    const updatedProperties = currentProperties.filter(p => p.id !== id);
    
    if (currentProperties.length === updatedProperties.length) {
       return { success: false, message: "Imóvel não encontrado." };
    }

    await fs.writeFile(DB_PATH, JSON.stringify(updatedProperties, null, 2));
    revalidatePath('/');
    revalidatePath('/admin');
    
    return { success: true, message: "Imóvel deletado com sucesso!" };
  } catch (error) {
    console.error("Failed to delete property", error);
    return { success: false, message: "Erro ao deletar do banco de dados." };
  }
}
