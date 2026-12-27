# MY Curtain & Blinds website

The website of www.mycurtain.com.au, made with plain HTML, CSS and JavaScript.
There is nothing to build: change a file, save it, and refresh the browser.

To look at the site on your own computer, open it through a small web server, because the pages link to folders.
In Visual Studio Code the extension "Live Server" does this: right-click `index.html`, then "Open with Live Server".


## Where things are

| Folder or file | What it holds |
| --- | --- |
| `index.html` | Home page |
| `about/`, `products/`, `gallery/`, ... | One folder per page, with the same address as on the original site |
| `404.html` | Shown when an address does not exist |
| `assets/css/` | Styles |
| `assets/js/` | Scripts |
| `assets/images/` | Photos (WebP) and icons |
| `assets/fonts/` | Fonts, stored here instead of on Google |
| `sitemap.xml`, `sitemap_index.xml`, `page-sitemap.xml`, `robots.txt` | For search engines |
| `google6ce6ab30d23eab66.html` | Proves to Google Search Console that the domain is yours. Keep it. |
| `favicon.ico` | Small icon for programs that ask for it by this name |
| `.htaccess` | Settings for the web server: one address per page, redirects from old addresses, speed |


## Styles

| File | What it styles |
| --- | --- |
| `global.css` | Colours, fonts, sizes, main tags, buttons and animations |
| `header.css`, `footer.css` | Top bar, header, menu and footer |
| `blocks.css` | Reusable blocks: page title, photo with text, feature cards, BlinQ iWidget container, sliding row |
| `home.css`, `about.css`, `products.css`, `gallery.css`, `contact.css`, `messages.css` | One page or group of pages |

The main colours are at the top of `global.css`. All lighter and darker shades are mixed from them,
so changing one colour there changes it everywhere.


## Screen sizes

| Mode | Width |
| --- | --- |
| Desktop | 1367px and up |
| Laptop | 1366px to 1025px |
| Tablet | 1024px to 768px |
| Mobile | 767px and below |

The site is at most 1920px wide, with the text in a container of 90%.
Only the backgrounds of the top bar, header and footer use the full width.


## Good to know

- **Header and footer** are part of every page. Change them with "replace in all files" in your editor.
- **New page:** copy the folder of a similar page, change its content, title and description,
  and add its address to `page-sitemap.xml`.
- **New gallery photo:** put the large photo in `assets/images/gallery/...` and a small one (560px wide)
  in the `small` folder next to it. Then copy a `photo-item` block in the gallery page: `src` is the large
  photo (for search engines), `srcset` the small one (for the photo wall).
  Tall photos also get the class `photo-item-tall`.
- **Renamed or removed page:** add a line to `.htaccess`, so the old address leads to the new one.
- **New question on the home page:** copy a `faq-item` block in `index.html`. Add the question to the
  `FAQPage` part at the end of the file too, that is the text Google reads.
- **Contact form:** a plain HTML form without a backend. The button opens the visitor's email app with the
  answers filled in (`contact.js`). To use a form service later, add its address as `action` to the form
  in `contact/index.html` and remove `contact.js`.
- **BlinQ iWidget:** the checkout page has a container that marks where the iWidget goes.
- **Google tag (Analytics):** in the head of every page. Only visits to the real domain are counted.


## Going live on the real domain

The best place is the web server that has the domain now (Apache). There, `.htaccess` does what WordPress did before:
it sends `mycurtain.com.au` to `www.mycurtain.com.au` and `http` to `https`. It also sends old photo addresses to the new files.

1. Make a full backup of the old site (files and database) and download it.
2. Copy all files to a test address first, for example `test.mycurtain.com.au`, and look at every page.
3. Move the old files out of the main folder of the domain, but keep them for a while. Then copy all files there.
   `.htaccess` is a hidden file, so check that it is copied too.
4. Check that `http://mycurtain.com.au/about` leads to `https://www.mycurtain.com.au/about/`,
   and that a wrong address shows `404.html`.
5. Send `sitemap_index.xml` to Google Search Console.

GitHub Pages can use the domain too, but it does not read `.htaccess`, so the old photo addresses would be lost.
