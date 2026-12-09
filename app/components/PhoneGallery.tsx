import Image from 'next/image'

// Phone screenshots are tall, so they read best side by side in a scrolling
// row rather than letterboxed inside a wide carousel.
export default function PhoneGallery({ images, title }: { images: string[]; title: string }) {
  return (
    <div
      className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6"
      tabIndex={0}
      aria-label={`${title} screenshots`}
    >
      {images.map((src, i) => (
        <div
          key={src}
          className="relative aspect-[9/19.5] w-48 shrink-0 snap-start overflow-hidden rounded-[1.75rem] border border-line bg-surface sm:w-56"
        >
          <Image
            src={src}
            alt={`${title} screenshot ${i + 1} of ${images.length}`}
            fill
            sizes="224px"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  )
}
