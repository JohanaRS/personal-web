import Image from "next/image"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Copias livianas para la web. Los originales no se modifican. */
const photos = {
  hero: { src: "/images/johana-hero-web.jpg", width: 1000, height: 1510 },
  about: { src: "/images/johana-about-web.jpg", width: 1000, height: 1510 },
  pausa: { src: "/images/johana-pausa-web.jpg", width: 1000, height: 1147 },
  lider: { src: "/images/johana-lider-web.jpg", width: 1000, height: 1123 },
  charla: { src: "/images/johana-charla-web.jpg", width: 1400, height: 933 },
  contacto: { src: "/images/johana-contacto-web.jpg", width: 1100, height: 946 },
  casa: { src: "/images/johana-casa-web.jpg", width: 1000, height: 1446 },
}

type PhotoName = keyof typeof photos

/** Retrato dentro del arco de la marca, con una etiqueta opcional sobre la foto. */
export function ArchPortrait({
  photo,
  alt,
  tag,
  position = "object-[50%_25%]",
}: {
  photo: PhotoName
  alt: string
  tag?: ReactNode
  position?: string
}) {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mr-0 lg:ml-auto lg:max-w-[30rem]">
      <div className="aspect-[5/6] overflow-hidden rounded-t-full lg:aspect-[6/7]">
        <Image {...photos[photo]} alt={alt} priority className={cn("size-full object-cover", position)} />
      </div>
      {tag && (
        <div className="absolute bottom-5 left-0 max-w-[19rem] rounded bg-signature px-5 py-4 text-brand-primary sm:max-w-none lg:bottom-8 lg:-left-9 lg:px-6">
          {tag}
        </div>
      )}
    </div>
  )
}

/** Foto con esquinas suaves. El recorte se define con className. */
export function Photo({
  photo,
  alt,
  className,
  priority,
}: {
  photo: PhotoName
  alt: string
  className?: string
  priority?: boolean
}) {
  return (
    <Image {...photos[photo]} alt={alt} priority={priority} className={cn("w-full rounded-2xl object-cover", className)} />
  )
}
