import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { css } from "@emotion/react";
import Img from "gatsby-image";

import _config from "./_config";

const grid = css`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const thumbButton = css`
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  .gatsby-image-wrapper {
    height: 100%;
    transition: transform 0.2s ease;
  }
  &:hover .gatsby-image-wrapper,
  &:focus-visible .gatsby-image-wrapper {
    transform: scale(1.03);
  }
  &:focus-visible {
    outline: 3px solid ${_config.colorTertiary};
    outline-offset: 2px;
  }
`;

const viewer = css`
  width: 100vw;
  max-width: 100vw;
  height: 100vh;
  max-height: 100vh;
  margin: 0;
  padding: 0;
  border: 0;
  background: rgba(0, 0, 0, 0.92);
  color: ${_config.colorWhite};
  &::backdrop {
    background: rgba(0, 0, 0, 0.92);
  }
  figure {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    margin: 0;
    padding: 56px 64px 24px;
    @media (max-width: ${_config.sizeSm}px) {
      padding: 56px 8px 16px;
    }
  }
  img {
    max-width: 100%;
    max-height: calc(100vh - 140px);
    object-fit: contain;
  }
  figcaption {
    margin-top: 12px;
    font-family: ${_config.fontQuintery};
    font-size: 1rem;
    text-align: center;
  }
`;

const control = css`
  position: absolute;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.15);
  color: ${_config.colorWhite};
  font-size: 1.75rem;
  line-height: 1;
  width: 48px;
  height: 48px;
  cursor: pointer;
  &:hover,
  &:focus-visible {
    background: rgba(255, 255, 255, 0.3);
  }
  &:focus-visible {
    outline: 3px solid ${_config.colorTertiary};
  }
`;

// A grid of album photos. Clicking one opens it full size, with previous and
// next buttons, arrow keys, and Escape to close.
export default function PhotoGallery({ photos, albumTitle }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(null);
  const shown = photos.filter((photo) => photo?.image?.childImageSharp);
  const count = shown.length;

  const open = (i) => {
    setIndex(i);
    dialog.current.showModal();
  };
  const step = (by) => setIndex((i) => (i + by + count) % count);

  useEffect(() => {
    const el = dialog.current;
    const onKey = (e) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  });

  const current = index === null ? null : shown[index];
  const altFor = (photo, i) =>
    photo.caption || `${albumTitle}, photo ${i + 1} of ${count}`;

  return (
    <>
      <ul css={grid}>
        {shown.map((photo, i) => (
          // An album can hold the same photo twice, so the file alone isn't unique.
          // eslint-disable-next-line react/no-array-index-key
          <li key={`${photo.image.childImageSharp.full.src}-${i}`}>
            <button
              type="button"
              css={thumbButton}
              onClick={() => open(i)}
              aria-label={`View larger: ${altFor(photo, i)}`}
            >
              <Img fluid={photo.image.childImageSharp.thumb} alt="" />
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} css={viewer} aria-label={`${albumTitle} photos`}>
        {current && (
          <figure>
            <img
              src={current.image.childImageSharp.full.src}
              srcSet={current.image.childImageSharp.full.srcSet}
              sizes="100vw"
              alt={altFor(current, index)}
            />
            <figcaption>
              {current.caption && <span>{current.caption} · </span>}
              {index + 1} of {count}
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          css={[control, { top: 12, right: 12 }]}
          onClick={() => dialog.current.close()}
          aria-label="Close"
        >
          ×
        </button>
        {count > 1 && (
          <>
            <button
              type="button"
              css={[control, { left: 8, top: "50%", marginTop: -24 }]}
              onClick={() => step(-1)}
              aria-label="Previous photo"
            >
              ‹
            </button>
            <button
              type="button"
              css={[control, { right: 8, top: "50%", marginTop: -24 }]}
              onClick={() => step(1)}
              aria-label="Next photo"
            >
              ›
            </button>
          </>
        )}
      </dialog>
    </>
  );
}

PhotoGallery.propTypes = {
  photos: PropTypes.arrayOf(
    PropTypes.shape({
      image: PropTypes.shape({ childImageSharp: PropTypes.shape({}) }),
      caption: PropTypes.string,
    })
  ).isRequired,
  albumTitle: PropTypes.string.isRequired,
};
