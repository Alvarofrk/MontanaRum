'use client'

export default function cloudinaryLoader({
    src,
    width,
    quality,
}: {
    src: string
    width: number
    quality?: number
}) {
    const params = ['f_auto', 'c_limit', `w_${width}`, `q_${quality || 'auto'}`]
    const normalizeSrc = src.startsWith('/') ? src.slice(1) : src
    return `https://res.cloudinary.com/dnemwrex0/image/upload/${params.join(',')}/${normalizeSrc}`
}
