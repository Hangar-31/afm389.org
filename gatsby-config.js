module.exports = {
  siteMetadata: {
    title: "Central Florida Musicians' Association",
    description: "[]",
    author: "Hangar 31 Development",
    siteUrl: "https://afm389.org",
  },
  // The old site sent /about to /about/ and browsers remember that redirect.
  // Redirecting back the other way loops, so serve both forms.
  trailingSlash: "ignore",
  // Netlify's auto-installed Gatsby adapter moves about/index.html to
  // about.html, which makes /about/ redirect. The site is fully static, so
  // skip it; gatsby-node.js writes the rewrites that serve both forms.
  adapter: { name: "static-files", adapt() {} },
  plugins: [
    // Lets every component use emotion's css prop
    {
      resolve: `gatsby-plugin-emotion`,
      // Auto labels crash on unnamed components like `export default function ()`
      options: { autoLabel: `never` },
    },

    // File sourcing into Gatsby for use with Gatsby Node API
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "images",
        path: `${__dirname}/static/assets`,
      },
    },
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "images",
        path: `${__dirname}/src/images`,
      },
    },
    // Creates a manifest for the website
    {
      resolve: "gatsby-plugin-manifest",
      options: {
        name: "Central Florida Musicians' Association",
        short_name: "CFMA",
        start_url: "/",
        background_color: "#FFFFFF",
        theme_color: "#6DA55F",
        display: "minimal-ui",
        icon: "src/images/logos/cfma-logo-orlando-florida.png",
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `news-and-articles`,
        path: `${__dirname}/static/news-and-articles`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `gallery`,
        path: `${__dirname}/static/gallery`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `site-content`,
        path: `${__dirname}/static/site-content`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `testimonials`,
        path: `${__dirname}/static/testimonials`,
      },
    },

    // Prefetch Google Fonts
    {
      resolve: `gatsby-plugin-google-fonts`,
      options: {
        fonts: [`Roboto Slab`, `Sarpanch`, `Staatliches`, `Assistant`],
      },
    },
    // Makes field "markdownRemark" queryable
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-relative-images`,
          },
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 1200,
            },
          },
        ],
      },
    },
    // Sitemap
    "gatsby-plugin-advanced-sitemap",

    // Helmet plugin
    "gatsby-plugin-react-helmet",
    "gatsby-plugin-netlify",

    // Robots TXT
    "gatsby-plugin-robots-txt",

    // Replaces the old offline service worker with one that removes itself.
    // Browsers that kept the old site's copy were stuck on it after launch.
    "gatsby-plugin-remove-serviceworker",

    // Creates ImageSharp nodes for image manipulation within GraphQL queries
    "gatsby-transformer-sharp",

    // Gives additional image processing functions
    "gatsby-plugin-sharp",

    {
      resolve: `gatsby-plugin-google-analytics`,
      options: {
        trackingId: "UA-146527665-1",
      },
    },
  ],
};
