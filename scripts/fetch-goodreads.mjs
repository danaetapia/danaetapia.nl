// Fetches the latest books from Goodreads and saves them to src/_data/books.json,
// which the page reads when it is built. Runs on GitHub before every build and once a day.
// The feed address (with its private key) comes from the GOODREADS_RSS secret, never from this file.
import { writeFile } from "node:fs/promises";

const FEED = (process.env.GOODREADS_RSS || "").trim().replace(/&amp;/g, "&");
const COUNT = 6;
const OUT = new URL("../src/_data/books.json", import.meta.url);

if (!FEED) {
  console.log("GOODREADS_RSS is not set; keeping the current books.json.");
  process.exit(0);
}

const tag = (block, name) => {
  const m = block.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  if (!m) return "";
  return m[1].replace(/^<!\[CDATA\[|\]\]>$/g, "").trim()
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">");
};

try {
  // Goodreads answers unknown clients with 404, so ask the way a browser does.
  const res = await fetch(FEED, {
    headers: {
      "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
      "accept": "application/rss+xml, application/xml;q=0.9, text/xml;q=0.8, */*;q=0.5",
      "accept-language": "en-US,en;q=0.9",
    },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, COUNT).map(([, b]) => ({
    title: tag(b, "title"),
    author: tag(b, "author_name"),
    link: tag(b, "link"),
    image: tag(b, "book_large_image_url") || tag(b, "book_medium_image_url") || tag(b, "book_image_url"),
  }));
  if (!items.length) throw new Error("no items in feed");
  await writeFile(OUT, JSON.stringify(items, null, 2) + "\n");
  console.log(`Saved ${items.length} books.`);
} catch (err) {
  console.log(`Could not fetch Goodreads (${err.message}); keeping the current books.json.`);
}
