# The Fabric Companion

*Buy less. Choose well. Make it last.*

A free, installable web app that helps people check a garment's fabric before buying it, understand what fibres do, and build a wardrobe that lasts. Plain HTML, CSS and JavaScript: no build step, no frameworks, no server.

## The five sections

| Section | What it does |
|---|---|
| **Check** | Enter a garment type and its composition (including lining). Gives a quick answer first: a three-step scale: *Strong match*, *Worth considering* or *Think twice*, with a one-line nudge, with one strength, one thing to watch and one thing to check. Tap **More detail** for label facts, general expectations, environmental notes and what the label can't tell you. Switch between **In a shop** and **Online** to get the right checks. |
| **Library** | Fibres (grouped as natural plant, natural animal, regenerated, synthetic, stretch), Guides (certifications, finishes and treatments, sustainability, fabric construction and quality, what a label must tell you), care guides, care-label symbols, privacy. |
| **Wardrobe** | Capsule wardrobe by season, with a tick for pieces you already own. |
| **Shop** | Buying guides by garment, buying online, hands-on checks (with online equivalents), principles. |
| **Saved** | Saved finds with name, retailer, price, link, notes and the Check result. Export and import as a file. |

## Files

| File | What it holds |
|---|---|
| `index.html` | Page structure |
| `styles.css` | All styling (ivory, taupe, beige, charcoal) |
| `config.js` | **Your settings**: analytics ID and feedback form link |
| `fibres.js` | Every fibre: name, family, why it's used, label spellings, ratings, Fibre Library pages |
| `rules.js` | Garment list, Fabric Check rules, what-to-check lists (shop and online), environmental notes |
| `guides.js` | Buying guides, capsule wardrobe, hands-on checks, buying online, care guide, principles, care symbols |
| `library-guides.js` | Library → Guides: certifications, finishes, sustainability, construction and quality, label law. Each card separates established facts, general expectations and what a label can't tell you, with sources |
| `app.js` | Logic only |
| `sw.js` | Offline support |
| `manifest.webmanifest` | Name, icon and colours for installing |
| `tests/check-labels.js` | Checks 64 sample labels still give the expected answer |

## Deploy on GitHub Pages

1. Upload **everything in this folder** (including `icons`, `fonts` and `tests`) to the repository, replacing the old files. Delete the old `data.js` and `README-2.md` from the repository.
2. **Settings → Pages**: Source = *Deploy from a branch*, branch *main*, folder */(root)*.
3. After 1–2 minutes it's live at `https://<username>.github.io/<repo-name>/`.

### Renaming the repository (do this before the pilot)

1. Repository **Settings → General → Repository name** → `fabric-companion` → **Rename**.
2. The new address is `https://<username>.github.io/fabric-companion/`. The old `/atelier/` address stops working (GitHub Pages doesn't redirect it), so anyone who installed the old version must open the new address and install again. Saved finds survive, because they're tied to the `github.io` site rather than the path.

## Pilot analytics and feedback (optional, free)

Both are off until you fill in `config.js`.

**Umami (anonymous usage statistics)**
1. Sign up at umami.is (Cloud, free Hobby plan) and **Add website** with your GitHub Pages address.
2. Copy the `data-website-id` value from the tracking code into `umamiWebsiteId` in `config.js`.
3. Events you'll see: `section` (which section was opened), `check` (garment type and result, never the label), `helpful` (yes / no), `save`, `export`, `first-visit`, `return-visit` (returned after 1–7, 8–30 or 31+ days).

**Tally (feedback form)**
1. Create a free form at tally.so, for example: *How did you use it? What was missing? Would you keep using it?*
2. Paste its share link into `feedbackUrl` in `config.js`. A *Send feedback* link then appears in the footer and after the *Helpful?* buttons.

Users can switch analytics off in **Library → Privacy**.

## Updating the app

Edit the files and re-upload. When online, the app loads the latest files, so changes appear as soon as GitHub Pages has published them (1–2 minutes). If you add a brand-new file, add it to `APP_FILES` in `sw.js` and bump `VERSION` (`fabric-companion-v4` → `fabric-companion-v5`).

### Editing content

- **A fibre**: add it to `FIBRES` and `FIBRE_ALIASES` in `fibres.js` (and optionally `FIBRE_PROPS` and `FIBRE_ENCYCLOPEDIA`).
- **What the Check says**: `SUITABILITY_RULES` in `rules.js`. The comment at the top explains conditions such as `'wool >= 70'` and `'has acrylic'`.
- **What to check in the shop / online**: `GARMENT_CHECKS` in `rules.js`.
- **Guides, capsule, care**: `guides.js`.
- **Library guides (certifications, finishes, sustainability, construction, label law)**: `library-guides.js`. The comment at the top explains the fact / expectation / can't-tell-you fields. Only add an "Established" point if you can link a source.

After changing `rules.js` or `fibres.js`, run `node tests/check-labels.js` (needs Node.js) or ask an AI assistant to run it.

## Accuracy rules for content

- Don't call any fibre simply good or bad: explain the trade-off.
- Keep facts (what the label says), general expectations and unknowns separate.
- Don't add a claim without a reliable source. Mark anything uncertain as a general expectation, or leave it out.
- No brand recommendations, so the app stays impartial.
