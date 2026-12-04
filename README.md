# My site: how to use it

## Your posting page ("Aliyah's desk")

Go to **https://ibidun-aliyah.github.io/admin/**.
It isn't linked anywhere, Google is told not to list it, and it only works on devices you've connected.
Bookmark it.

**First time on a device:** follow the steps on the page to make a GitHub key (pick the **ibidun-aliyah.github.io** repo; it only lets the page
edit that one repo), paste it in, and press Connect. Do this on your own phone and laptop only,
never on a shared computer. "Disconnect this device" removes the key.

**Writing a post:** New post → title, one-line summary, date, type, topics → write → Publish.
"Keep this hidden for now" saves it as a draft that only you can see.
Posting something from the past? Set the date to when it happened.

**✦ Tidy it up with AI:** write rough notes in the post box and tap the pink button. Google's Gemini turns them
into a neat post (title, summary, headings, topics) and shows you the result first. "Use this" fills it all in,
"Only use the text" keeps your title and topics, "Keep mine" throws it away. It needs a free Gemini key from
aistudio.google.com/apikey (no card needed), saved only on your device.

**Project cards:** switch on "Show this as a project card" to put the post in "Things I've built" on the
home page as a flip-over trading card. Add a short name, a badge, the tech used and a picture.
"Rare" makes it shiny, so save that for your proudest wins. Newest cards come first.

**Photos:** "Add cover photo" for the top of the post, or "Add photo here" to drop one into the text.
Big photos are shrunk automatically.

The public site updates about a minute after you press Publish.
Every post has a **Share on LinkedIn** button at the bottom.

## My CV

On your posting page, tap **My CV** to upload your CV as a PDF (or replace or remove it). Once it's up,
your site shows a "CV" link in the menu and "View / Download my CV" buttons on the home and About pages.
Everything in it is public, so consider taking your phone number off the copy you upload.

## Edit my site

On your posting page, tap **Edit my site** to change any words on your home page and About page:
your year, headline, intro, the big number stickers, the moving pink strip, About sections, skills,
your links and what Google shows. Put *stars* around words to make them pink and ==double equals==
for the yellow highlighter. Nothing changes until you press **Save changes**.

## Topics

Topic pages (AI & ML, Robotics, Embedded & IoT, Industry, Community, For fun) live in
`src/lib/topics.ts`. Add a line there to create a new topic. It shows up on the site
and as a tick box on your posting page.

## Get on Google (free)

1. Go to https://search.google.com/search-console and add your site's address.
2. Choose "HTML tag", copy only the `content="..."` value into `googleVerification`
   in `src/site.config.ts`, wait a minute, then press Verify.
3. Under "Sitemaps", submit `sitemap-index.xml`.
4. Put your site link on LinkedIn, Instagram and your GitHub profile.

## Note

The repo is public, so hidden drafts don't appear on the website but can still be read on GitHub.

## How publishing works

The `source` branch holds the site and your posts. Every change there rebuilds the site
and publishes it to the `main` branch, which is what GitHub Pages shows. Don't edit `main` by hand.
