import React from "react";
import { css } from "@emotion/react";
import { graphql, Link } from "gatsby";
import moment from "moment";

// Config
import _config from "../components/_config";
import CmsImage from "../components/CmsImage";

// Components
import Layout from "../components/layout";
import SEO from "../components/seo";
import {
  H31SectionTitleFullWidth,
  H31LayoutContainer,
  H31LayoutRow,
  H31LayoutCol,
  H31Text3,
} from "../components/h31";

const albumGrid = css`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const albumCard = css`
  display: block;
  height: 100%;
  color: ${_config.colorSecondary};
  text-decoration: none;
  background: #f9f9f9;
  .cover {
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background: ${_config.colorLightGrey};
  }
  .cover .gatsby-image-wrapper {
    height: 100%;
    transition: transform 0.2s ease;
  }
  &:hover .cover .gatsby-image-wrapper,
  &:focus-visible .cover .gatsby-image-wrapper {
    transform: scale(1.03);
  }
  &:focus-visible {
    outline: 3px solid ${_config.colorTertiary};
    outline-offset: 2px;
  }
  .details {
    padding: 15px 20px 20px;
  }
  h2 {
    margin: 0 0 5px;
    font-family: ${_config.fontPrimary};
    font-size: 1.35rem;
  }
  p {
    margin: 0;
    font-family: ${_config.fontQuintery};
    color: ${_config.colorDarkGrey};
  }
`;

export default function Gallery({ data }) {
  const albums = data.allMarkdownRemark.nodes;

  return (
    <Layout>
      <SEO
        title="Photo Gallery"
        description="Photos from Central Florida Musicians' Association events, performances and gatherings."
      />

      {/* On phones the "Don't Go It Alone" bar overlays the top of the page,
          which is meant to be a header photo. Leave room for it instead. */}
      <div
        css={css`
          display: none;
          @media (max-width: 719px) {
            display: block;
            height: 50px;
          }
        `}
      />

      <H31SectionTitleFullWidth
        backgroundColor={_config.colorPrimary}
        titleSmall="Central FL Musicians Association"
        titleLarge="Photo Gallery"
      />

      <H31LayoutContainer
        fluid
        as="section"
        css={css`
          margin: 30px 0 60px;
        `}
      >
        <H31LayoutRow>
          <H31LayoutCol xs={12} xl={{ span: 10, offset: 1 }}>
            {albums.length === 0 ? (
              <H31Text3
                css={css`
                  text-align: center;
                `}
              >
                New photo albums are coming soon.
              </H31Text3>
            ) : (
              <ul css={albumGrid}>
                {albums.map((album) => {
                  const { title, date } = album.frontmatter;
                  // Same rule as the album page: skip photos that can't be shown.
                  const photos = (album.frontmatter.photos || []).filter(
                    (photo) => photo?.image?.childImageSharp
                  );
                  const count = photos.length;
                  return (
                    <li key={album.fields.path}>
                      <Link to={album.fields.path} css={albumCard}>
                        <div className="cover">
                          <CmsImage image={photos[0]?.image} alt="" />
                        </div>
                        <div className="details">
                          <h2>{title}</h2>
                          <p>
                            {moment.utc(date).format("MMMM D, YYYY")} ·{" "}
                            {count} {count === 1 ? "photo" : "photos"}
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </H31LayoutCol>
        </H31LayoutRow>
      </H31LayoutContainer>
    </Layout>
  );
}

export const query = graphql`
  query GalleryPage {
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/static/gallery/" } }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        fields {
          path
        }
        frontmatter {
          title
          date
          photos {
            image {
              childImageSharp {
                fluid(maxWidth: 600, maxHeight: 450, cropFocus: CENTER) {
                  ...GatsbyImageSharpFluid
                }
              }
            }
          }
        }
      }
    }
  }
`;
