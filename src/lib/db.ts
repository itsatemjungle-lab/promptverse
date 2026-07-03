"use server";

import { revalidatePath } from 'next/cache';
import { createClient } from './supabase/server';

export type Category = {
  id: string;
  name: string;
};

export type Prompt = {
  id: string;
  categoryId: string;
  title: string;
  promptText: string;
  imageUrl?: string;
  createdAt: string;
};

// Category Actions
export async function getCategories() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  if (error) {
    console.error('Supabase error fetching categories:', error);
    return [];
  }

  return (data || []) as Category[];
}

export async function addCategory(name: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('categories')
    .insert({ name })
    .select()
    .single();

  if (error) {
    console.error('Supabase error adding category:', error);
    throw new Error('Failed to add category');
  }

  revalidatePath('/');
  return data as Category;
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();
  
  // Clean up Supabase prompts
  await supabase.from('prompts').delete().eq('category', id);

  // Delete the category itself
  const { error } = await supabase.from('categories').delete().eq('id', id);

  if (error) {
    console.error('Supabase error deleting category:', error);
    throw new Error('Failed to delete category');
  }

  revalidatePath('/');
}

export async function updateCategory(id: string, name: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from('categories')
    .update({ name })
    .eq('id', id);

  if (error) {
    console.error('Supabase error updating category:', error);
    throw new Error('Failed to update category');
  }

  revalidatePath('/');
}

// Prompt Actions
export async function getPromptsByCategory(categoryId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('category', categoryId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Supabase error fetching prompts:', error);
    return [];
  }

  return (data || []).map(row => ({
    id: row.id,
    categoryId: row.category,
    title: row.title,
    promptText: row.prompt,
    imageUrl: row.image_url,
    createdAt: row.created_at
  })) as Prompt[];
}

export async function addPrompt(categoryId: string, title: string, promptText: string, imageUrl?: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('prompts')
    .insert({
      title,
      prompt: promptText,
      category: categoryId,
      image_url: imageUrl || null
    })
    .select()
    .single();

  if (error) {
    console.error('Supabase error adding prompt:', error);
    throw new Error('Failed to add prompt');
  }

  revalidatePath('/');
  return {
    id: data.id,
    categoryId: data.category,
    title: data.title,
    promptText: data.prompt,
    imageUrl: data.image_url,
    createdAt: data.created_at
  } as Prompt;
}

export async function deletePrompt(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from('prompts')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Supabase error deleting prompt:', error);
    throw new Error('Failed to delete prompt');
  }

  revalidatePath('/');
}

export async function updatePromptTitle(id: string, newTitle: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from('prompts')
    .update({ title: newTitle, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    console.error('Supabase error updating prompt title:', error);
    throw new Error('Failed to update prompt title');
  }

  revalidatePath('/');
}

export async function updatePromptDetails(id: string, title: string, promptText: string, imageUrl?: string) {
  const supabase = await createClient();
  
  const updateData: any = {
    title,
    prompt: promptText,
    updated_at: new Date().toISOString()
  };
  
  if (imageUrl !== undefined) {
    updateData.image_url = imageUrl;
  }

  const { error } = await supabase
    .from('prompts')
    .update(updateData)
    .eq('id', id);

  if (error) {
    console.error('Supabase error updating prompt details:', error);
    throw new Error('Failed to update prompt details');
  }

  revalidatePath('/');
}
