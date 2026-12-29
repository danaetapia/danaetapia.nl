// Builds danaetapia.nl from the text files in src/content.
// Each folder in src/content becomes one list on the page; files are shown in filename order
// (that is why they start with 01-, 02-, ...).

export default function (eleventyConfig) {
  const byName = (a, b) => a.inputPath.localeCompare(b.inputPath);
  for (const name of ["now", "works", "research", "programmes"]) {
    eleventyConfig.addCollection(name, (api) =>
      api.getFilteredByGlob(`src/content/${name}/*.md`).sort(byName)
    );
  }
  eleventyConfig.addCollection("pages", (api) =>
    Object.fromEntries(
      api.getFilteredByGlob("src/content/*.md").map((p) => [p.fileSlug, p])
    )
  );

  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  // The 40C3 talk (danaetapia.nl/fiat) is a finished HTML page: copy it as is.
  eleventyConfig.ignores.add("src/fiat/**");
  eleventyConfig.addPassthroughCopy("src/fiat");
  // The reading library (danaetapia.nl/aleph) is an encrypted, finished HTML page: copy it as is.
  eleventyConfig.ignores.add("src/aleph/**");
  eleventyConfig.addPassthroughCopy("src/aleph");
  eleventyConfig.addPassthroughCopy({ "src/files": "/" });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
