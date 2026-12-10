import Image from 'next/image'

import type { Media } from '@/payload-types'

export function MediaImage({ media, priority }: { media: Media; priority?: boolean }) {
  if (!media.url) return null
  return (
    <figure className="media">
      <Image
        src={media.url}
        alt={media.alt}
        width={media.width ?? 1200}
        height={media.height ?? 800}
        priority={priority}
        sizes="(max-width: 760px) 100vw, 720px"
      />
      {media.credit ? <figcaption>Photo: {media.credit}</figcaption> : null}
    </figure>
  )
}
