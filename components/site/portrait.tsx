import Image from "next/image"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

const photos = {
  hero: "/images/johana-hero-web.jpg",
  about: "/images/johana-about-web.jpg",
}

/** Retrato dentro del arco de la marca, con una etiqueta opcional sobre la foto. */
export function ArchPortrait({
  photo,
  alt,
  tag,
  position = "object-[50%_25%]",
}: {
  photo: keyof typeof photos
  alt: string
  tag?: ReactNode
  position?: string
}) {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mr-0 lg:ml-auto lg:max-w-[30rem]">
      <div className="aspect-[5/6] overflow-hidden rounded-t-full lg:aspect-[6/7]">
        <Image
          src={photos[photo]}
          alt={alt}
          width={1000}
          height={1510}
          priority
          className={cn("size-full object-cover", position)}
        />
      </div>
      {tag && (
        <div className="absolute bottom-5 left-0 max-w-[19rem] rounded bg-signature px-5 py-4 text-brand-primary sm:max-w-none lg:bottom-8 lg:-left-9 lg:px-6">
          {tag}
        </div>
      )}
    </div>
  )
}

export function Photo({ photo, alt, className }: { photo: keyof typeof photos; alt: string; className?: string }) {
  return (
    <Image
      src={photos[photo]}
      alt={alt}
      width={1000}
      height={1510}
      className={cn("w-full rounded-2xl object-cover object-[50%_25%]", className)}
    />
  )
}
