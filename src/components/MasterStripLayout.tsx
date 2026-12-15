"use client";

import { encodePublicAssetPath } from "@/lib/content";
import type { DesignImageGroup } from "@/lib/types";
import { Fragment, useEffect, useRef } from "react";

function StripImage({
  alt,
  className,
  imageClassName = "master-strip__img",
  src
}: {
  alt: string;
  className?: string;
  imageClassName?: string;
  src: string;
}) {
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt} className={imageClassName} draggable={false} src={encodePublicAssetPath(src)} />
    </figure>
  );
}

export function MasterStripLayout({
  description,
  heroImages,
  imageGroups = [],
  keywordList,
  largeSansTitle = false,
  portfolioImages = [],
  section,
  stackedImages = [],
  matchImageHeights = false,
  title,
  year
}: {
  description: string;
  heroImages: string[];
  imageGroups?: DesignImageGroup[];
  keywordList: string;
  largeSansTitle?: boolean;
  portfolioImages?: string[];
  section: string;
  stackedImages?: string[];
  matchImageHeights?: boolean;
  title: string;
  year: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasIntroCopy = Boolean(keywordList || description);
  const hasIntroPanel = Boolean(title.trim() || keywordList || description);
  const stackSet = new Set(stackedImages);
  const stack = stackedImages.filter((image) => portfolioImages.includes(image));
  let stackPlaced = false;

  useEffect(() => {
    const row = scrollRef.current;
    if (!row) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      row.scrollLeft += event.deltaY * 0.9;
    };

    row.addEventListener("wheel", onWheel, { passive: false });
    return () => row.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div
      aria-label="Project presentation"
      className={`master-strip${stack.length > 0 ? " master-strip--fitted" : ""}${
        matchImageHeights ? " master-strip--matched" : ""
      }`}
      ref={scrollRef}
    >
      <div className="master-strip__track">
        {hasIntroPanel ? (
          <article
            className={`master-strip__panel master-strip__panel--intro${
              hasIntroCopy ? "" : " master-strip__panel--intro-title-only"
            }${largeSansTitle ? " master-strip__panel--intro-sans" : ""}`}
          >
            <header className="master-strip__intro-head">
              {year || section.toLowerCase() !== title.trim().toLowerCase() ? (
                <p className="master-strip__eyebrow">
                  {year ? `${section} · ${year}` : section}
                </p>
              ) : null}
              {title.trim() ? (
                <h1
                  className={`master-strip__title${
                    largeSansTitle ? " master-strip__title--sans" : ""
                  }`}
                >
                  {title}
                </h1>
              ) : null}
            </header>

            {keywordList || description ? (
              <div className="master-strip__intro-body">
                {keywordList ? (
                  <p className="master-strip__text master-strip__text--keywords">
                    <span className="master-strip__label master-strip__label--keywords">Keywords:</span> {keywordList}
                  </p>
                ) : null}
                {description ? (
                  <>
                    <p className="master-strip__label master-strip__label--section">Introduction</p>
                    <p className="master-strip__text master-strip__text--body">{description}</p>
                  </>
                ) : null}
              </div>
            ) : null}
          </article>
        ) : null}

        {imageGroups.length > 0
          ? imageGroups.map((group) => (
              <Fragment key={group.label}>
                <article className="master-strip__panel master-strip__panel--group">
                  <h2 className="master-strip__group-label">{group.label}</h2>
                </article>
                {group.images.map((image, index) => (
                  <StripImage
                    alt={`${group.label}, image ${index + 1}`}
                    className="master-strip__panel master-strip__panel--portfolio"
                    key={`${group.label}-${index + 1}-${image}`}
                    src={image}
                  />
                ))}
              </Fragment>
            ))
          : null}

        {imageGroups.length === 0
          ? portfolioImages.map((image, index) => {
          if (stackSet.has(image)) {
            if (stackPlaced || stack.length < 2) return null;
            stackPlaced = true;
            return (
              <div className="master-strip__panel master-strip__panel--stack" key="stacked-landscapes">
                {stack.map((stackedImage, stackIndex) => (
                  <StripImage
                    alt={`${title}, detail ${stackIndex + 1}`}
                    className="master-strip__stack-frame"
                    imageClassName="master-strip__img"
                    key={stackedImage}
                    src={stackedImage}
                  />
                ))}
              </div>
            );
          }

          return (
            <StripImage
              alt={`${title}, image ${index + 1}`}
              className="master-strip__panel master-strip__panel--portfolio"
              key={`portfolio-${index + 1}-${image}`}
              src={image}
            />
          );
        })
          : null}

        {heroImages.map((image, index) => (
          <StripImage
            alt={`${title} — 大片 ${index + 1}`}
            className="master-strip__panel master-strip__panel--hero"
            key={`hero-${index + 1}-${image}`}
            src={image}
          />
        ))}
      </div>
    </div>
  );
}
