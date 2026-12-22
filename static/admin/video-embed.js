// Adds a "Video" button to the CMS markdown editor. Editors paste a YouTube or
// Vimeo link; the post stores a small HTML block with an embedded player that
// the site's news template styles.

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function unescapeHtml(text) {
  return String(text || "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
}

// Turns a YouTube or Vimeo page link into its player address, or null.
function embedUrl(link) {
  let url;
  let address = String(link || "").trim();
  // Links are often copied without the https:// part.
  if (address && !/^[a-z][a-z0-9+.-]*:/i.test(address)) {
    address = `https://${address}`;
  }
  try {
    url = new URL(address);
  } catch (e) {
    return null;
  }
  const host = url.hostname.replace(/^(www\.|m\.|music\.)/, "");
  const parts = url.pathname.split("/").filter(Boolean);

  let youtubeId = null;
  if (host === "youtu.be") youtubeId = parts[0];
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (url.searchParams.get("v")) youtubeId = url.searchParams.get("v");
    else if (["embed", "shorts", "live", "v"].includes(parts[0]))
      youtubeId = parts[1];
  }
  if (youtubeId && /^[\w-]{6,}$/.test(youtubeId)) {
    return `https://www.youtube-nocookie.com/embed/${youtubeId}`;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const ids = parts.filter((part) => /^\d+$/.test(part));
    if (!ids.length) return null;
    // Unlisted Vimeo links carry a privacy hash after the id.
    const after = parts[parts.indexOf(ids[0]) + 1];
    const hash = url.searchParams.get("h") || (/^[0-9a-f]+$/i.test(after || "") ? after : null);
    return `https://player.vimeo.com/video/${ids[0]}${hash ? `?h=${hash}` : ""}`;
  }
  return null;
}

function videoBlock({ url, title }) {
  const src = embedUrl(url);
  const label = title || "Video";
  if (!src) return `[${label}](${url || ""})`;
  return (
    `<div class="video-embed" data-url="${escapeHtml(url)}">` +
    `<iframe src="${escapeHtml(src)}" title="${escapeHtml(label)}" loading="lazy" ` +
    `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" ` +
    `allowfullscreen></iframe></div>`
  );
}

CMS.registerEditorComponent({
  id: "video",
  label: "Video",
  fields: [
    {
      name: "url",
      label: "YouTube or Vimeo link",
      widget: "string",
      hint: "Paste the link from the video's page or its Share button.",
    },
    {
      name: "title",
      label: "Video title",
      widget: "string",
      required: false,
      hint: "Describes the video for screen readers.",
    },
  ],
  pattern: /^<div class="video-embed" data-url="([^"]*)"><iframe src="[^"]*" title="([^"]*)"[^>]*><\/iframe><\/div>$/m,
  fromBlock: (match) => ({
    url: unescapeHtml(match[1]),
    title: unescapeHtml(match[2]),
  }),
  toBlock: videoBlock,
  toPreview: (data) =>
    embedUrl(data.url)
      ? `<div style="position:relative;aspect-ratio:16/9">${videoBlock(data).replace(
          "<iframe ",
          '<iframe style="position:absolute;inset:0;width:100%;height:100%;border:0" '
        )}</div>`
      : "<p>Paste a YouTube or Vimeo link to show the video.</p>",
});
