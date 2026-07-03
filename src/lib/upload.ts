"use server";

import { createClient } from './supabase/server';
import { randomUUID } from 'crypto';
import path from 'path';

export async function uploadImage(formData: FormData): Promise<string> {
  const file = formData.get('image') as File | null;
  if (!file) {
    throw new Error('No file provided');
  }

  const supabase = await createClient();
  
  // Convert File to Buffer for safer Node.js upload
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Generate unique filename
  const extension = path.extname(file.name) || '.jpg';
  const filename = `${randomUUID()}${extension}`;

  const { data, error } = await supabase
    .storage
    .from('uploads')
    .upload(filename, buffer, {
      contentType: file.type || 'image/jpeg',
      cacheControl: '3600',
      upsert: false
    });

  if (error) {
    console.error('Supabase storage error:', error);
    throw new Error('Failed to upload image');
  }

  // Get public URL
  const { data: publicUrlData } = supabase
    .storage
    .from('uploads')
    .getPublicUrl(filename);

  return publicUrlData.publicUrl;
}
