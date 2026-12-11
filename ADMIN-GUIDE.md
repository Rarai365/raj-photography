# Updating Raj Photography (no code needed)

Photos, the home background, the About page and contact details are all edited on the admin page:

**`https://<your-site>.vercel.app/admin`**

## One-time setup: your sign-in token

The admin signs in with a GitHub token (a password just for this site).

1. GitHub → profile picture → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. Name it `photography admin` and pick an expiry you're comfortable with.
3. **Repository access** → *Only select repositories* → `raj-photography`.
4. **Permissions** → *Repository permissions* → **Contents: Read and write**.
5. **Generate token**, copy it, and keep it in your password manager.
6. Open `/admin` → **Sign In with Token** → paste.

The token stays in that browser only. If it expires, make a new one the same way.

## Everyday tasks

| I want to… | Go to | Do this |
|---|---|---|
| Upload a photo | **Photos → Gallery photos** | **Add Photo** → choose the image → give it a title and category → **Save** |
| Upload lots of photos | same | Repeat **Add Photo** for each one, then press **Save** once at the end |
| Put a photo on the Home page | same | Open it → tick **Show on Home page** → **Save** |
| Remove a photo from the site | same | Click its bin icon → **Save** |
| Delete the image file too | **Assets** (top bar) | Select the file in `images/uploads` → **Delete** (do this *after* removing it from the gallery) |
| Reorder photos | same | Drag photos up/down → **Save** (top of the list shows first) |
| Change the home background | **Pages → Home page** | Click **Background photo** → upload or pick one → **Save** |
| Change the About photo | **Pages → About page** | Click **Side photo** → **Save** |
| Edit About text, timeline, kit | **Pages → About page** | Edit, add or remove lines → **Save** |
| Change email / phone / socials | **Pages → Contact info** | Edit → **Save** (updates Contact page, footer and the enquiry form) |
| Add a new category (e.g. Landscape) | **Site settings → Gallery page & categories** | **Add** → label `Landscape`, short code `landscape` → **Save**. It then appears in each photo's Category list |

## Good to know

- **Big camera files are fine.** Uploads are automatically shrunk to max 2560px and converted to WebP before they're saved, so the site stays fast.
- **No pixel sizes to enter.** The site reads each photo's shape when it rebuilds, so portrait and landscape shots show correctly.
- **Removing ≠ deleting.** The bin icon on a photo takes it off the website; the file stays in **Assets** until you delete it there. That's handy if you want to bring it back.
- Category filter buttons only appear on the Work page when at least one photo uses that category.

## What happens when I press Save?

The change is saved to GitHub and Vercel rebuilds the site automatically. **Wait about 1 minute**, then refresh the site.

## If something looks wrong

Every save is recorded in GitHub (repository → **Commits**, each one starts with "Admin:"). Open the commit from before the problem and use **Revert** to undo it.
