# Cartowise Website (`cartowise.com`)

Static marketing site, Privacy Policy, and Support pages for **Cartowise** by BaselineCraft, hosted on **GitHub Pages** with zero build step.

## Pages

- **`/`** (`index.html`) — Landing page with interactive Natural Earth World Mastery Atlas preview
- **`/privacy`** (`privacy/index.html`) — Privacy Policy URL for Google Play and Apple App Store
- **`/support`** (`support/index.html`) — Support URL and FAQ for App Store Connect
- **`/404.html`** — Custom not-found page

## Local Preview

```bash
python3 -m http.server 8765
```

Then open <http://localhost:8765/>.

## Wiring Up Store Links

Once Cartowise is live on Google Play and the Apple App Store, search for `<!-- STORE_LINK_GOOGLE_PLAY -->` and `<!-- STORE_LINK_APPLE_APP_STORE -->` in `index.html` and swap the placeholder `div.store-badge` elements for `<a>` links to the published store listings.

## GitHub Pages & Namecheap DNS Setup

1. In GitHub **Settings → Pages**:
   - Source: **Deploy from a branch** → `main` / `/ (root)`
   - Custom domain: `cartowise.com` (stored in `CNAME`)
   - Check **Enforce HTTPS** once DNS finishes propagating
2. In **Namecheap → Domain List → Manage → Advanced DNS**, add:

| Type | Host | Value | TTL |
| --- | --- | --- | --- |
| `A` Record | `@` | `185.199.108.153` | Automatic |
| `A` Record | `@` | `185.199.109.153` | Automatic |
| `A` Record | `@` | `185.199.110.153` | Automatic |
| `A` Record | `@` | `185.199.111.153` | Automatic |
| `CNAME` Record | `www` | `baselinecraft.github.io.` | Automatic |

3. Optional email forwarding in **Namecheap → Domain List → Manage → Redirect Email**:
   - Forward `support` (`support@cartowise.com`) to your personal inbox.
