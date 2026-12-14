# AINARAW — Premium Digital QR Menu

Bilingual (Kazakh / Russian) QR menu for **AINARAW Coffee House**, with a cart and ordering through WhatsApp.
It is a plain static site with no build step and no server. It runs on any static host and opens straight from disk.

```
ainaraw/
├── index.html          page markup + SEO metadata
├── css/styles.css      brand styling (palette, typography, animations)
├── js/app.js           interface logic (language, cart, search, WhatsApp)
├── data/
│   ├── config.js       ← WhatsApp number, address, hours, Instagram, map link
│   └── menu.js         ← categories and products (names, prices, photos…)
├── images/             product images (current ones are placeholders)
├── qr/                 QR code: print card (PNG) + plain SVG
└── tools/
    ├── make_qr.py      regenerate the QR code for any URL
    └── make_images.py  regenerate the placeholder illustrations
```

## 1. Before publishing: fill in the real data

Everything you need to edit is in **`data/`**. You do not need to touch the design files.

### `data/config.js`
| Field | What to put |
|---|---|
| `whatsappNumber` | Business WhatsApp number, digits only, with country code, e.g. `77011234567` |
| `contacts.address` / `contacts.hours` | Address and working hours, in `kz` and `ru` |
| `contacts.phoneDisplay` | Phone number as shown in the footer |
| `contacts.instagram` | Instagram handle without `@` |
| `contacts.mapsUrl` | Google Maps link (Share → Copy link) |
| `orderTypes` | Any of `"pickup"`, `"delivery"`, `"table"` |

### `data/menu.js`
- **All products are SAMPLES** (`Кофе үлгісі №1 / Кофе — образец №1`, and so on). Replace the names, descriptions, ingredients, sizes and prices with the real menu.
- Each product has `kz` and `ru` text. `price` is a plain number in tenge (`1500`).
- `labels`: `"hit"` (Хит), `"new"` (Жаңа / Новинка), `"recommend"` (Ұсынамыз / Рекомендуем). Can be empty.
- `available: false` hides a product without deleting it.
- To add a product, copy a block `{ … },` and give it a new unique `id`.
- A category with no products is hidden automatically.
- Once the real menu is in, set `showSampleNotice: false` to remove the "sample menu" notice.

### Photos
Put the photos in `images/`, for example `images/cappuccino.jpg`, and set `image: "images/cappuccino.jpg"` on the product.
For a consistent look, use **landscape 4:3 photos**, about **1200×900 px**, compressed to **under 250 KB** each (JPG or WebP).
The current `.svg` illustrations are placeholders drawn in the brand palette.

## 2. Deploy (permanent URL for the QR code)

### Option A: GitHub Pages (free; this repository is already public)
1. GitHub → **Settings → Pages**.
2. *Source*: **Deploy from a branch**. Pick the branch that holds the `ainaraw/` folder, folder **`/ (root)`**, then **Save**.
3. After about a minute the menu is live at
   **https://faridaerish-sketch.github.io/tarsurma/ainaraw/**
4. The QR code in `qr/` already points to this address.

### Option B: Netlify / Vercel / Cloudflare Pages (custom domain such as `menu.ainaraw.kz`)
- **Netlify**: app.netlify.com → *Add new site → Deploy manually* → drag and drop the `ainaraw` folder.
- **Cloudflare Pages / Vercel**: connect the repository and set the *root directory* to `ainaraw`. No build command.
- Connect your domain in the host's settings.

### Option C: your own hosting
Upload the contents of `ainaraw/` to the site root over FTP or the file manager.

> Changing the menu later does not change the URL, so printed QR codes keep working.

## 3. QR code

`qr/ainaraw-menu-qr.png` is a branded card ready to print (table tents, stickers). `qr/ainaraw-menu-qr.svg` is the plain code for designers.
If the site ends up at a different URL (your own domain), regenerate the code:

```bash
pip install "qrcode[pil]"
python3 tools/make_qr.py https://menu.ainaraw.kz/
```

Useful options: `…/?lang=ru` opens the menu in Russian (Kazakh is the default).

## 4. How ordering works
1. The guest adds items to the cart. Quantities and the total are calculated automatically.
2. They enter a name (optional), choose pickup, delivery or table, and add a comment.
3. **"WhatsApp арқылы тапсырыс беру / Заказать через WhatsApp"** opens WhatsApp with a ready-made message to your number.
   Nothing is sent automatically: the guest checks the message and presses send.

Example message (RU):
```
AINARAW COFFEE HOUSE

Новый заказ:
1. Капучино (350 мл) — 2 шт. — 3 000 ₸

Итого: 3 000 ₸

Имя клиента: Айгерим
Способ получения: Самовывоз
Комментарий: без сахара
```

The cart, favourites and chosen language are saved in the guest's browser (localStorage).

## 5. Test locally
```bash
cd ainaraw
python3 -m http.server 8000
# open http://localhost:8000
```

## Notes
- No admin panel: the menu is edited in `data/menu.js`, which needs no login or database and leaves nothing to secure. If you later need an admin panel, it should sit behind authentication (for example Netlify Identity or Decap CMS).
- Fonts: Cormorant Garamond (headings) and Montserrat (interface), from Google Fonts, with Kazakh characters supported.
