# Publish Aurelia Salon on GitHub Pages

No Git installation needed — you can do all of this in the browser.

## 1. Create the GitHub repository

1. Go to https://github.com/new while logged in.
2. Repository name: **`yourusername.github.io`** (replace `yourusername` with your actual GitHub username).
   - This special name makes your site live at `https://yourusername.github.io`.
3. Choose **Public**.
4. Check **Add a README file**.
5. Click **Create repository**.

## 2. Upload the website files

1. In your new repo, click **Add file → Upload files**.
2. Upload these three files from `salon-website`:
   - `index.html`
   - `styles.css`
   - `script.js`
   - (You can also upload `DEPLOY.md`; it doesn't affect the site.)
3. Click **Commit changes**.

## 3. Turn on GitHub Pages

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)**
3. Click **Save**.
4. Wait 1–5 minutes, then visit `https://yourusername.github.io`.

## 4. Buy a domain

Recommended registrars: Cloudflare Registrar, Namecheap, or Google Domains (Squarespace Domains).

Buy a name such as `aureliasalon.com`. During checkout, skip any add-on hosting — you only need the domain registration.

## 5. Connect the domain to GitHub Pages

### In GitHub
1. Repo **Settings → Pages → Custom domain**.
2. Enter your domain, e.g. `www.aureliasalon.com` or `aureliasalon.com`, and click **Save**.
3. GitHub will create a `CNAME` file in the repo root automatically.

### At your domain registrar (DNS settings)
Set these records:

| Type  | Name/Host | Value                         |
|-------|-----------|-------------------------------|
| A     | `@`       | `185.199.108.153`             |
| A     | `@`       | `185.199.109.153`             |
| A     | `@`       | `185.199.110.153`             |
| A     | `@`       | `185.199.111.153`             |
| CNAME | `www`     | `yourusername.github.io`      |

If your registrar asks for a "root/apex" setup, the four A records handle `aureliasalon.com`, and the CNAME handles `www.aureliasalon.com`.

### Back in GitHub
Once DNS has propagated (anywhere from a few minutes to 24–48 hours), tick **Enforce HTTPS** under Settings → Pages.

Your site will then load at `https://aureliasalon.com`.

## Useful checks
- DNS propagation: https://dnschecker.org
- SSL/HTTPS status: https://www.ssllabs.com/ssltest/

## Notes
- The booking form currently only displays an on-screen confirmation. To receive real bookings, connect it to a form service such as Formspree, Netlify Forms, or a backend/email integration.
- Photos and Google Fonts load from external URLs, so an internet connection is required.
