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
  eleventyConfig.addPassthroughCopy({ "src/files": "/" });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
