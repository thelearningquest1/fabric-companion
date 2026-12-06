# The Fabric Companion

*Buy less. Choose well. Make it last.*

**Know what you're buying.** Understand clothing labels, recognise quality and make more informed buying decisions. A free, installable web app: plain HTML, CSS and JavaScript, with no build step, no frameworks and no server.

## The five sections

| Section | What it does |
|---|---|
| **Check** (main feature) | Choose Women or Men, the garment, and enter its composition (including lining or filling). The answer comes on a three-step scale: *Promising composition*, *Suitable with considerations* or *Potential performance limitations*. If the label is incomplete, it says *Not enough information to assess* and explains exactly what's missing. **Full assessment** shows the breakdown, what works, limitations, checks before buying, care, the limits of the assessment and the evidence behind it. |
| **Library** | Fibres (from the knowledge library, with an evidence level on every statement), Guides (certifications, finishes, sustainability, construction, label law), care, care symbols, **How we assess** (method, evidence levels, all sources) and privacy. |
| **Wardrobe** | Capsule wardrobe by season for Women or Men, with a tick for pieces you already own. |
| **Buying Guide** (was Shop) | Guides by garment, buying online, hands-on checks, principles. The page address is still `#shop` so old links work. |
| **Saved** | Saved finds with the Check result. Export and import as a file. |

## Files

| File | What it holds |
|---|---|
| `index.html` | Page structure |
| `styles.css` | All styling (ivory, taupe, beige, charcoal) |
| `config.js` | **Your settings**: analytics ID, feedback form link, version number |
| `fibres.js` | Every fibre the Check recognises: name, family, one-line role, label spellings (including other languages and fibre codes) |
| `knowledge.js` | **The knowledge library**: evidence levels, sources, and one entry per fibre with properties (each with evidence level and sources), pros, cons, uses, limitations, blends, care and review date. Kept separate from the screens so it can be reviewed or licensed on its own |
| `rules.js` | Garment list (Women/Men), Fabric Check rules (each with an id, evidence level and sources), what-to-check lists, environmental notes |
| `guides.js` | Buying guides, capsule wardrobe, hands-on checks, buying online, care guide, principles, care symbols |
| `library-guides.js` | Library → Guides, with sources |
| `app.js` | Logic only: reading labels, validation, assessment, screens |
| `sw.js` | Offline support |
| `manifest.webmanifest` | Name, icon and colours for installing |
| `tests/check-labels.js` | 141 label tests: 120 compositions (every garment type), 16 invalid inputs, 5 accepted-with-a-note |
| `tests/data-integrity.js` | About 1,600 checks that the knowledge library, rules, sources and garments fit together |
| `tests/functional.js` | Optional browser test (needs Playwright): uses the app like a shopper, plus accessibility checks |
| `tools/build-registers.js` | Regenerates the registers in `docs/` from the data |
| `docs/` | Rules register, knowledge library (readable and JSON), statements needing research, unsupported-claims register |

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
3. Events you'll see: `section` (which section was opened), `check` (garment type, result and, if the label couldn't be assessed, the reason, such as `nomain` or `total`; never the label itself), `helpful` (yes / no), `save`, `export`, `first-visit`, `return-visit` (returned after 1–7, 8–30 or 31+ days).

**Tally (feedback form)**
1. Create a free form at tally.so, for example: *How did you use it? What was missing? Would you keep using it?*
2. Paste its share link into `feedbackUrl` in `config.js`. A *Send feedback* link then appears in the footer and after the *Helpful?* buttons.

Users can switch analytics off in **Library → Privacy**.

## Updating the app

Edit the files and re-upload. When online, the app loads the latest files, so changes appear as soon as GitHub Pages has published them (1–2 minutes). On every release, bump `VERSION` in `sw.js` (`fabric-companion-v16` → `fabric-companion-v17`) and `version` in `config.js`. If you add a brand-new file, also add it to `APP_FILES` in `sw.js` (the data test checks this).

### Editing content

- **A fibre**: add it to `FIBRES` and `FIBRE_ALIASES` in `fibres.js`, and add its key to an entry in `knowledge.js` (or a new entry with the next `FIB-` number).
- **A fact about a fibre**: edit its entry in `knowledge.js`. Give every statement a `level` and, if it is Established, Depends on the fabric or a Standard, at least one source id. Update `reviewed`.
- **A new source**: add it to `SOURCES` in `knowledge.js` with the next `S` number, only after reading it. Say in `note` exactly what it supports and its limits.
- **What the Check says**: `SUITABILITY_RULES` in `rules.js`. Every rule needs `id`, `level` and `src`. Never reuse an id.
- **What to check in the shop / online**: `GARMENT_CHECKS` in `rules.js`.
- **Guides, capsule, care**: `guides.js`. **Library guides**: `library-guides.js`.

After any change, run the tests (they need only Node.js):

```
node tests/check-labels.js
node tests/data-integrity.js
node tools/build-registers.js
```

The last one refreshes the registers in `docs/`. If you changed an answer on purpose, update the expected result in `tests/check-labels.js` and say why in the commit message.

## Accuracy rules for content

- Don't call any fibre simply good or bad: explain the trade-off.
- Keep facts (what the label says), general expectations and unknowns separate.
- Don't add a claim without a reliable source you have read. Mark anything else as Practical advice or Needs research, or leave it out.
- Never fabricate a reference. If a claim is AI-drafted, it stays AI-drafted until a person has checked it against the source.
- Don't favour natural or synthetic fibres: judge each on how it suits the garment.
- No brand recommendations, so the app stays impartial.
