const SUPABASE_URL = 'https://eqlnmpmfhxdllkuetury.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxbG5tcG1maHhkbGxrdWV0dXJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2OTczNzIsImV4cCI6MjA5NjI3MzM3Mn0.ehpdizTUxQui3JYC6IJTQTTXa_O4ie0xtVlCucsqfR8'

export const PLACEHOLDER = '/images/placeholder.svg'

export type LodgeImageData = {
  image: string
  gallery: string[]
}

export async function fetchAllLodgeImages(): Promise<Record<string, LodgeImageData>> {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/lodges?select=slug,image_urls,logo_url`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
      }
    )
    if (!res.ok) return {}
    const rows: Array<{ slug: string; image_urls: string[] | null; logo_url: string | null }> =
      await res.json()

    const result: Record<string, LodgeImageData> = {}
    for (const row of rows) {
      const urls = (row.image_urls || []).filter(Boolean)
      const fallback = row.logo_url || PLACEHOLDER
      result[row.slug] = {
        image: urls[0] || fallback,
        gallery: urls,
      }
    }
    return result
  } catch (e) {
    return {}
  }
}

export function resolveLodgeImage(
  overrides: Record<string, LodgeImageData>,
  slug: string,
  staticImage: string
): string {
  return overrides[slug]?.image || staticImage
}

export function resolveLodgeGallery(
  overrides: Record<string, LodgeImageData>,
  slug: string,
  staticGallery: string[]
): string[] {
  const gallery = overrides[slug]?.gallery
  return gallery && gallery.length > 0 ? gallery : staticGallery
}
