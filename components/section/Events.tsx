"use client";
type GalleryItem = {
  image: string;
  title: string;
  description: string;
};

type GalleryData = {
  heading: string;
  description: string;
  items: GalleryItem[];
};

const data: GalleryData = {
  heading: "Our Events",
  description:
    "A look back at the events, ideas, and entrepreneurial experiences brought to life by E-Cell.",
  items: [
    {
      image:
        "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/pitchers2.webp",
      title: "Pitchers Game 2026",
      description:
        "A high-energy pitching experience where aspiring founders bring their ideas to the stage.",
    },
    {
      image:
        "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/esammelan1.webp",
      title: "E-Sammelan 2025",
      description:
        "An engaging gathering that connects students with the people and ideas shaping entrepreneurship.",
    },
    {
      image:
        "https://ik.imagekit.io/ecellgcoea/ecell-website/ecellgcoea/events/nec1.webp",
      title: "National Entrepreneurship Challenge 25",
      description:
        "A nationwide challenge encouraging students to learn, build, and lead through entrepreneurship.",
    },
  ],
};

import { useEffect, useRef, useState } from "react";

export function Gallery({
  data,
  interval = 1800,
}: {
  data: GalleryData;
  interval?: number;
}) {
  const { heading, description, items = [] } = data;
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [expandedImage, setExpandedImage] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Copy of the first slide at the end, for a seamless loop
  const slides = items.length > 1 ? [...items, items[0]] : items;
  const mobileIndex = items.length > 0 ? index % items.length : 0;
  const mobileItem = items[mobileIndex];

  useEffect(() => {
    if (items.length < 2) return;

    // On the copy: after the slide finishes, jump back to the real first one
    if (index === items.length) {
      const reset = setTimeout(() => {
        setAnimate(false);
        setIndex(0);
      }, 750);
      return () => clearTimeout(reset);
    }

    const next = setTimeout(() => {
      setAnimate(true);
      setIndex(index + 1);
    }, interval);
    return () => clearTimeout(next);
  }, [index, items.length, interval]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (expandedImage && !dialog.open) {
      dialog.showModal();
    } else if (!expandedImage && dialog.open) {
      dialog.close();
    }
  }, [expandedImage]);

  return (
    <section className="bg-bg px-3 py-10 text-fg sm:px-6">
      <div className="mx-auto max-w-259">
        <header className="mb-8 flex flex-col items-start gap-5 md:mb-12">
          <h2 className="max-w-sm text-3xl leading-[1.1] tracking-tight md:text-4xl">
            {heading}
          </h2>
          <p className="max-w-xl text-md leading-relaxed text-muted">
            {description}
          </p>
        </header>

        <div className="mx-auto max-w-lg rounded-2xl bg-[#17151a] p-2 md:hidden">
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-[#0d0b10]">
            {mobileItem && (
              <button
                type="button"
                key={mobileIndex}
                onClick={() => setExpandedImage(mobileItem)}
                aria-label={`Expand ${mobileItem.title} image`}
                className="absolute inset-0 h-full w-full cursor-zoom-in"
              >
                <img
                  src={mobileItem.image}
                  alt={mobileItem.title}
                  className="h-full w-full animate-[event-image-reveal_700ms_ease-out_both] object-cover motion-reduce:animate-none"
                />
              </button>
            )}
          </div>
          {mobileItem && (
            <div className="flex min-h-36 items-start justify-between gap-4 px-4 py-4">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-fg">
                  {mobileItem.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-fg/70">
                  {mobileItem.description}
                </p>
              </div>
              <span className="shrink-0 pt-1 text-xs text-muted">
                Tap to expand ↗
              </span>
            </div>
          )}
        </div>

        <div className="hidden aspect-video w-full overflow-hidden rounded-xl bg-bg md:block">
          <div
            className={`flex h-full ${animate ? "transition-transform duration-700 ease-in-out" : ""}`}
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((item, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setExpandedImage(item)}
                aria-label={`Expand ${item.title} image`}
                className="relative h-full w-full shrink-0 cursor-zoom-in text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-6xl items-baseline gap-5 px-6 pb-10 text-fg md:px-24">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight md:text-4xl">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-2 max-w-md text-sm text-fg/70">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <dialog
        ref={dialogRef}
        onClose={() => setExpandedImage(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setExpandedImage(null);
          }
        }}
        aria-label={expandedImage?.title}
        className="m-auto max-h-[90vh] max-w-[90vw] overflow-visible bg-transparent p-0 text-fg backdrop:bg-black/85"
      >
        {expandedImage && (
          <div className="relative">
            <button
              type="button"
              autoFocus
              onClick={() => setExpandedImage(null)}
              aria-label="Close expanded image"
              className="absolute -right-3 -top-3 z-10 flex size-10 items-center justify-center rounded-full bg-bg text-2xl text-fg"
            >
              &times;
            </button>
            <img
              src={expandedImage.image}
              alt={expandedImage.title}
              className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
            />
          </div>
        )}
      </dialog>
    </section>
  );
}

export default function Hero() {
  return (
    <div className="bg-bg p-2 sm:p-10">
      <Gallery data={data} />
    </div>
  );
}
