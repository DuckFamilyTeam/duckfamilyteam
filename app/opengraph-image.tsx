import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const alt = 'Duck Family Team: Google Ads, Google Business profil i izrada sajtova'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/**
 * Slika za deljenje linkova: prvi prizor sa početne, gotov fajl u public/img.
 *
 * Adresa `/opengraph-image` je ostala ista, jer je navode sve stranice (lib/og.ts). Do
 * 2026-12-19 slika se crtala iz koda, u fontu bez č, ć, š, ž i đ.
 */
export default function OpengraphImage() {
  return new Response(new Uint8Array(readFileSync(join(process.cwd(), 'public/img/og-pocetna.png'))), {
    headers: { 'Content-Type': contentType },
  })
}
