# Astro on Cloudflare for a public, static site

The site is a set of public pages with no client accounts. We moved it from plain HTML on GitHub Pages to Astro, because we want to add content and sections without copying markup. We chose Cloudflare as the host because the GitHub Pages terms do not allow it to run an online business. Cloudflare serves static files free and without a limit, and it can also run the small amount of server code that the planned AI chat needs.

## Considered Options

- **Plain HTML**: enough for a very small site, but each new review or project means copied markup.
- **Next.js**: its main strengths are logins and live data, which this site does not need.
- **Netlify**: has built-in forms, but each publish and all visitor traffic use the same small free allowance.

## Consequences

- GitHub Actions publishes to Cloudflare, because the direct Cloudflare connection needs the repository owner to install it.
- The quote form uses Formspree until the studio owns a domain. Resend then replaces it, because Resend needs a verified domain.
