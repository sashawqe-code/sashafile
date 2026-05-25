import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const p = await params;
  const { code } = p;
  
  console.log(`[API Download] Gelen code: ${code}`);

  // Fetch record using Service Role Key
  const { data: file, error } = await supabaseAdmin
    .from('files')
    .select('*')
    .eq('public_code', code)
    .single();

  if (error) {
    console.error(`[API Download] Files select error:`, error);
    return NextResponse.json({ error: 'Dosya bulunamadi.' }, { status: 404 });
  }

  console.log(`[API Download] Files select sonucu:`, file);

  const expiresAt = new Date(file.expires_at);
  const now = new Date();
  
  console.log(`[API Download] Expires at: ${expiresAt.toISOString()}`);
  console.log(`[API Download] Current time: ${now.toISOString()}`);

  if (now > expiresAt) {
    console.warn(`[API Download] Linkin suresi dolmus.`);
    return NextResponse.json({ error: 'Bu linkin suresi dolmus.' }, { status: 410 });
  }

  console.log(`[API Download] Storage path: ${file.storage_path}`);

  // Create signed URL
  const { data, error: signedUrlError } = await supabaseAdmin.storage
    .from('uploads')
    .createSignedUrl(file.storage_path, 60, {
      download: file.original_name,
    });

  if (signedUrlError || !data) {
    console.error(`[API Download] Signed URL error:`, signedUrlError);
    return NextResponse.json({ error: 'Indirme baglantisi olusturulamadi.' }, { status: 500 });
  }

  console.log(`[API Download] Signed URL basariyla olusturuldu, yonlendiriliyor...`);
  
  return NextResponse.redirect(data.signedUrl);
}
