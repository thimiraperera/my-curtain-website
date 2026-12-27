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
  in the `small` folder next to it. Then copy a `photo-item` block in the gallery page.
  Tall photos also get the class `photo-item-tall`.
- **New question on the home page:** copy a `faq-item` block in `index.html`. Add the question to the
  `FAQPage` part at the end of the file too, that is the text Google reads.
- **Contact form:** a plain HTML form without a backend. The button opens the visitor's email app with the
  answers filled in (`contact.js`). To use a form service later, add its address as `action` to the form
  in `contact/index.html` and remove `contact.js`.
- **BlinQ iWidget:** the checkout page has a container that marks where the iWidget goes.
- **Google tag (Analytics):** in the head of every page. Only visits to the real domain are counted.


## Going live on the real domain

1. Copy all files to the main folder of the domain, or add the domain in the GitHub Pages settings.
2. Check that a wrong address shows `404.html`. GitHub Pages does this by itself, other hosts may need a setting.
3. Send `sitemap_index.xml` to Google Search Console.
