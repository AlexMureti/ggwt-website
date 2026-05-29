import { useState, useEffect } from 'react'

export const BASE_PHOTOS = [
  { src: '/images/WhatsApp Image 2026-01-14 at 17.17.42.jpeg', span: 'row-span-2' },
  { src: '/images/WhatsApp Image 2026-01-14 at 17.17.43.jpeg', span: '' },
  { src: '/images/WhatsApp Image 2026-01-14 at 17.17.44.jpeg', span: '' },
  { src: '/images/WhatsApp Image 2026-01-14 at 17.17.53.jpeg', span: 'col-span-2' },
  { src: '/images/WhatsApp Image 2026-01-14 at 17.17.54.jpeg', span: '' },
  { src: '/images/WhatsApp Image 2026-01-14 at 17.17.57.jpeg', span: '' },
  { src: '/images/WhatsApp Image 2026-01-14 at 17.17.58.jpeg', span: '' },
  { src: '/images/WhatsApp Image 2026-01-14 at 17.17.59.jpeg', span: 'row-span-2' },
  { src: '/images/6a4e4058-64bf-47ca-8fc5-067598523775.jpg',   span: '' },
  { src: '/images/7c078e6d-5230-4a1a-a586-4b2b428eece4 (1) (1).jpg', span: '' },
  { src: '/images/WhatsApp Image 2026-01-14 at 17.17.41 (1).jpeg', span: 'col-span-2' },
]

const STORAGE_KEY = 'ggwt_gallery_extra'

export function useGallery() {
  const [extra, setExtra] = useState([])

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      setExtra(stored)
    } catch {
      setExtra([])
    }
  }, [])

  const photos = [...BASE_PHOTOS, ...extra]

  const addPhoto = (src, caption = '') => {
    const newPhoto = { src, caption, span: '', addedByAdmin: true }
    const updated = [...extra, newPhoto]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setExtra(updated)
  }

  const removePhoto = (src) => {
    const updated = extra.filter(p => p.src !== src)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setExtra(updated)
  }

  return { photos, extra, addPhoto, removePhoto }
}
