'use server'

import { supabaseAdmin } from '../lib/supabase';

export interface FileRecord {
  original_name: string;
  storage_path: string;
  file_size: number;
  file_type: string;
  public_code: string;
  expires_at: string;
}

export async function uploadAndSaveFile(formData: FormData) {
  const file = formData.get('file') as File;
  const recordStr = formData.get('record') as string;
  
  if (!file) {
    throw new Error('Dosya bulunamadi');
  }
  
  if (!recordStr) {
    throw new Error('Kayit verisi bulunamadi');
  }

  // Backend Validation: Size limit (50 MB)
  const MAX_SIZE = 50 * 1024 * 1024;
  if (file.size > MAX_SIZE) {
    throw new Error('Maksimum dosya boyutu 50 MB olmalidir.');
  }

  // Backend Validation: Blocked extensions
  const blockedExtensions = ['.exe', '.bat', '.cmd', '.scr', '.js', '.vbs', '.msi'];
  const fileNameLower = file.name.toLowerCase();
  const hasBlockedExtension = blockedExtensions.some(ext => fileNameLower.endsWith(ext));
  
  if (hasBlockedExtension) {
    throw new Error('Guvenlik nedeniyle bu dosya turu yuklenemez.');
  }

  const record: FileRecord = JSON.parse(recordStr);

  // Convert Next.js File to Buffer for Supabase Node.js client
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Upload file bypassing RLS
  const { error: uploadError } = await supabaseAdmin.storage
    .from('uploads')
    .upload(record.storage_path, buffer, {
      contentType: record.file_type || 'application/octet-stream',
      upsert: true
    });

  if (uploadError) {
    console.error('Supabase Storage Error:', uploadError);
    throw new Error('Dosya yuklenemedi: ' + uploadError.message);
  }

  // Save record bypassing RLS
  const { data, error: dbError } = await supabaseAdmin
    .from('files')
    .insert([record])
    .select()
    .single();

  if (dbError) {
    console.error('Supabase DB Error (insert):', dbError);
    throw new Error('Veritabani kaydi basarisiz: ' + dbError.message);
  }

  return data;
}

export async function getFileByCode(code: string) {
  const { data, error } = await supabaseAdmin
    .from('files')
    .select('*')
    .eq('public_code', code)
    .single();

  if (error) {
    console.error('Supabase DB Error (select):', error);
    return null;
  }

  return data;
}

export async function getSignedDownloadUrl(storagePath: string) {
  const { data, error } = await supabaseAdmin.storage
    .from('uploads')
    .createSignedUrl(storagePath, 60, {
      download: true, // Forces download headers
    });

  if (error || !data) {
    console.error('Supabase Storage Error (signed url):', error);
    return null;
  }

  return data.signedUrl;
}
