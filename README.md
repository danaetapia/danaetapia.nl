# danaetapia.nl

Every change saved to this repository is published on danaetapia.nl within a couple of minutes.
You only ever need to touch two folders: `src/content` (texts) and `src/images` (pictures).

## Change a text

1. Open the file in `src/content` (for example `src/content/works/01-fiat.md`).
2. Click the pencil, edit, then **Commit changes**.

Each file has two parts. Between the `---` lines are the short fields (title, dates, format, image, links).
Below them is the description, written as plain text. A blank line starts a new paragraph,
`*text*` makes italics.

## Add a photo

1. Open `src/images`, choose **Add file → Upload files**, drop the photo in and commit.
   Use simple names without spaces, for example `operational-closure-dnb.jpg`.
2. In the work's file, write the name after `image:`

   ```
   image: operational-closure-dnb.jpg
   ```

The portrait works the same way, in `src/content/about.md` after `portrait:`.
For the CV, upload `cv.pdf` into `src/files`.

## Add a new entry

Copy an existing file in the same folder and change it. The number at the start of the file name
sets the order on the page (`01-` comes first). Entries without a description show as a single line.

Folders: `now` (the current works under the name), `works`, `research`, `programmes`.
`home.md`, `studio.md` and `about.md` hold the remaining texts.

## Reading list

The "Recently read" covers can come from Goodreads once a day. The feed address is stored as the
repository secret `GOODREADS_RSS` (Settings → Secrets and variables → Actions), never in the files.

## Design

Layout: `src/index.njk`. Styles: `src/assets/style.css`. Animation and accordions: `src/assets/site.js`.

### If the Goodreads feed is unavailable

Write the books yourself in `src/content/reading.md`, newest first. For each one fill in `title` and `author`,
and add the `isbn` to show its cover (covers come from Open Library). The section stays hidden while the list is empty.
A working Goodreads feed, when there is one, takes precedence over this list.
