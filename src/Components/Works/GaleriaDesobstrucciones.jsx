'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'

// Cambiá las rutas por tus archivos (carpeta /public)
const media = [
    { type: 'image', src: '/public/assets/hidrojet.webp', alt: 'Desobstrucción de cañería' },
    { type: 'image', src: '/public/assets/hidrojeet.webp', alt: 'Limpieza de cámara' },
    { type: 'video', src: '/public/assets/trabajo1.mp4', poster: '' },
    { type: 'video', src: '/public/assets/trabajo2.mp4', poster: '' },
    { type: 'video', src: '/public/assets/trabajo3.mp4', poster: '' },
    { type: 'video', src: '/public/assets/trabajo4.mp4', poster: '' },
    { type: 'video', src: '/public/assets/trabajo5.mp4', poster: '' },
    { type: 'image', src: '/public/assets/destapprof.webp', alt: 'Trabajo con Hidrovac' },
]

export default function GaleriaDesobstrucciones() {
    const [open, setOpen] = useState(false)

    // Cerrar con Escape y bloquear el scroll del fondo
    useEffect(() => {
        if (!open) return
        const onKey = (e) => e.key === 'Escape' && setOpen(false)
        document.addEventListener('keydown', onKey)
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', onKey)
            document.body.style.overflow = ''
        }
    }, [open])

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 font-bold text-slate-900 transition hover:bg-sky-50"
            >
                Ver desobstrucciones
                <ArrowRight size={18} />
            </button>

            {open && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Galería de desobstrucciones"
                >
                    <div
                        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white p-4 sm:p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="absolute right-3 top-3 rounded-full bg-slate-900 p-2 text-white"
                            aria-label="Cerrar"
                        >
                            <X size={18} />
                        </button>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {media.map((item) =>
                                item.type === 'video' ? (
                                    <video
                                        key={item.src}
                                        src={item.src}
                                        poster={item.poster}
                                        controls
                                        preload="metadata"
                                        className="aspect-video w-full rounded-xl bg-black object-cover"
                                    />
                                ) : (
                                    <img
                                        key={item.src}
                                        src={item.src}
                                        alt={item.alt}
                                        loading="lazy"
                                        className="aspect-video w-full rounded-xl object-cover"
                                    />
                                ),
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}