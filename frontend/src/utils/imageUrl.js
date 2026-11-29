// The lesson API returns an image filename, /images/... path, or full URL.
// Uploaded files are served by the existing Express backend /images route.
const API_URL = String(import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '')

export const getImageUrl = (image) => {
  if (typeof image !== 'string' || !image.trim()) return ''

  const value = image.trim()

  // Keep the original hosted image URL (for existing externally stored photos).
  if (/^https?:\/\//i.test(value)) return value

  // Accept filenames, /images/name.jpg, images/name.jpg and public/images/name.jpg.
  // Never replace database photos with stock/generated artwork.
  let imagePath = value.replace(/\\/g, '/').replace(/^\/+/, '')
  imagePath = imagePath.replace(/^public\//i, '')

  if (!/^images\//i.test(imagePath)) {
    imagePath = `images/${imagePath}`
  }

  return API_URL ? `${API_URL}/${encodeURI(imagePath)}` : `/${encodeURI(imagePath)}`
}
