import Image from "next/image"

const variants = {
  desktop: {
    src: "/brand/logo-horizontal-558.png",
    width: 558,
    height: 162,
    sizes: "186px",
    className: "hidden h-auto w-[186px] object-contain lg:block",
  },
  mobile: {
    src: "/brand/monograma-176.png",
    width: 176,
    height: 176,
    sizes: "44px",
    className: "block size-11 object-contain lg:hidden",
  },
  footer: {
    src: "/brand/logo-blanco-calidad.png",
    width: 864,
    height: 264,
    sizes: "288px",
    className: "h-auto w-72 max-w-full object-contain",
  },
} as const

export function BrandLogo({ variant }: { variant: keyof typeof variants }) {
  return <Image {...variants[variant]} alt="" loading={variant === "footer" ? "lazy" : "eager"} />
}
