// Build settings for Eleventy 3.1.2. Each part is explained in a comment.
export default function (eleventyConfig) {
  // Copy these files into the finished site unchanged.
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/media");
  eleventyConfig.addPassthroughCopy("src/favicon.svg");

  // Eleventy 3 has no built-in "head" filter. Use it to show the first few
  // items of a list, for example: {% for item in list | head(3) %}
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));

  // On GitHub Pages the site lives under /repo-name/. Templates handle this
  // with the "url" filter. Text written in Pages CMS can't use that filter,
  // so this one adds the prefix to links and images in page content that
  // start with "/" (for example /contact/ or /media/photo.jpg). Links that
  // already have the prefix, and full web addresses, are left alone.
  const base = (process.env.PATH_PREFIX || "/").replace(/^\/+|\/+$/g, "");
  const prefix = base ? `/${base}/` : "/";
  const escaped = base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(href|src)="/(?!/|${escaped}/)`, "g");
  eleventyConfig.addFilter("prefixLinks", (html) =>
    !base || typeof html !== "string" ? html : html.replace(pattern, `$1="${prefix}`)
  );

  return {
    dir: { input: "src", output: "_site" },
    // Set by PATH_PREFIX in .github/workflows/deploy.yml. Use "/" for a custom domain.
    pathPrefix: prefix,
    markdownTemplateEngine: "njk",
  };
}
