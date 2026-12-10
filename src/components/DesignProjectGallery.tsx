"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { encodePublicAssetPath } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_SLOTS = 3;

export function DesignProjectGallery({
  images,
  title
}: {
  images: string[];
  title: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const extended = images.length > GALLERY_SLOTS;
  const slots = extended ? images : Array.from({ length: GALLERY_SLOTS }, (_, index) => images[index] ?? "");
  const lead = extended ? slots.slice(0, GALLERY_SLOTS) : slots;
  const rest = extended ? slots.slice(GALLERY_SLOTS) : [];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const items = gsap.utils.toArray<HTMLElement>("[data-gallery-item]", root);

    const ctx = gsap.context(() => {
      items.forEach((item) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            toggleActions: "play none none reverse"
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out"
        });
      });
    }, root);

    return () => ctx.revert();
  }, [images.length]);

  const figures = (group: string[], start: number) =>
    group.map((image, index) => {
      const slot = start + index + 1;
      return (
        <figure
          className={`design-project-gallery__item${image ? "" : " design-project-gallery__item--empty"}`}
          data-gallery-item
          data-slot={slot}
          key={`gallery-slot-${slot}`}
        >
          {image ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={`${title}, image ${slot}`}
                className="design-project-gallery__image"
                draggable={false}
                src={encodePublicAssetPath(image)}
              />
            </>
          ) : (
            <span className="design-project-gallery__placeholder" aria-hidden="true" />
          )}
        </figure>
      );
    });

  return (
    <div className={`design-project-gallery${extended ? " design-project-gallery--extended" : ""}`} ref={rootRef}>
      {extended ? <div className="design-project-gallery__lead">{figures(lead, 0)}</div> : figures(lead, 0)}
      {rest.length > 0 ? <div className="design-project-gallery__rest">{figures(rest, GALLERY_SLOTS)}</div> : null}
    </div>
  );
}
