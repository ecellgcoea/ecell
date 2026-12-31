"use client";

import Reveal from "@/components/ui/Reveal";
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

export function Gallery({ data }: { data: GalleryData }) {
  const { heading, description, items = [] } = data;
  const [expandedImage, setExpandedImage] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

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
    <section id="events" className="bg-bg px-3 py-10 text-fg sm:px-6">
      <div className="mx-auto max-w-259">
        <Reveal>
          <header className="mb-8 flex flex-col items-start gap-5 md:mb-12">
            <h2 className="max-w-sm text-3xl leading-[1.1] tracking-tight md:text-4xl">
              {heading}
            </h2>
            <p className="max-w-xl text-md leading-relaxed text-muted">
              {description}
            </p>
          </header>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.image} delay={0.08 * index}>
              <article className="overflow-hidden rounded-2xl border border-line bg-bg">
                <button
                  type="button"
                  onClick={() => setExpandedImage(item)}
                  aria-label={`Expand ${item.title} image`}
                  className="block aspect-[16/9] w-full cursor-zoom-in overflow-hidden"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </button>
                <div className="p-5">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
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
