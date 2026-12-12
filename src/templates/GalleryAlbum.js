import React from "react";
import { css } from "@emotion/react";
import { graphql } from "gatsby";
import moment from "moment";

// Config
import _config from "../components/_config";
import PhotoGallery from "../components/PhotoGallery";
import { richParagraphs } from "../components/RichText";

// Components
import Layout from "../components/layout";
import SEO from "../components/seo";
import {
  H31SectionTitleFullWidth,
  H31LayoutContainer,
  H31LayoutRow,
  H31LayoutCol,
  H31Text3,
  H31ButtonFillArrow,
} from "../components/h31";

export default function GalleryAlbum({ data }) {
  const { title, date, description, photos } = data.markdownRemark.frontmatter;

  return (
    <Layout>
      <SEO
        title={`${title} | Photo Gallery`}
        description={description || `Photos from ${title}.`}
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
        titleSmall={moment.utc(date).format("MMMM D, YYYY")}
        titleLarge={title}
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
            <div
              css={css`
                margin-bottom: 20px;
              `}
            >
              <H31ButtonFillArrow
                arrowDirection="left"
                carrotColor={_config.colorTertiary}
                primaryColor={_config.colorWhite}
                secondaryColor={_config.colorTertiary}
                text="All Albums"
                link="/gallery"
              />
            </div>
            {description &&
              richParagraphs(description).map((paragraph, i) => (
                // eslint-disable-next-line react/no-array-index-key
                <H31Text3 key={i}>{paragraph}</H31Text3>
              ))}
            <PhotoGallery photos={photos || []} albumTitle={title} />
          </H31LayoutCol>
        </H31LayoutRow>
      </H31LayoutContainer>
    </Layout>
  );
}

export const query = graphql`
  query GalleryAlbum($id: String!) {
    markdownRemark(id: { eq: $id }) {
      frontmatter {
        title
        date
        description
        photos {
          caption
          image {
            childImageSharp {
              thumb: fluid(maxWidth: 600, maxHeight: 450, cropFocus: CENTER) {
                ...GatsbyImageSharpFluid
              }
              full: fluid(maxWidth: 2000) {
                src
                srcSet
              }
            }
          }
        }
      }
    }
  }
`;
