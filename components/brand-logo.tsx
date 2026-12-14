import Image from "next/image"

const variants = {
  desktop: {
    src: "/brand/logo-horizontal.png",
    width: 2400,
    height: 696,
    sizes: "186px",
    className: "hidden h-auto w-[186px] object-contain lg:block",
  },
  mobile: {
    src: "/brand/monograma.png",
    width: 1900,
    height: 1900,
    sizes: "44px",
    className: "block size-11 object-contain lg:hidden",
  },
  footer: {
    src: "/brand/logo-blanco.png",
    width: 2400,
    height: 734,
    sizes: "240px",
    className: "h-auto w-60 max-w-full object-contain",
  },
} as const

export function BrandLogo({ variant }: { variant: keyof typeof variants }) {
  return <Image {...variants[variant]} alt="" loading={variant === "footer" ? "lazy" : "eager"} />
}
