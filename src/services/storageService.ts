import { supabase } from './supabase';

const BUCKET_NAME = 'clothing-images';

export const uploadImage = async (
  userId: string,
  imageUri: string,
  fileName: string
): Promise<{ url: string | null; error: any }> => {
  try {
    // Read the file
    const response = await fetch(imageUri);
    const blob = await response.blob();

    // Upload to Supabase Storage
    const filePath = `${userId}/${Date.now()}-${fileName}`;
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, blob, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) throw error;

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

    return { url: publicUrl, error: null };
  } catch (error) {
    console.error('Image upload error:', error);
    return { url: null, error };
  }
};

export const deleteImage = async (filePath: string): Promise<{ error: any }> => {
  try {
    const { error } = await supabase.storage.from(BUCKET_NAME).remove([filePath]);

    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Image delete error:', error);
    return { error };
  }
};
