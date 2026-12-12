# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Portfolio files

- `src/lib/site-content.ts`: the owner's supplied profile, education, projects, sample certificates, public links, and page wording. Unsupplied details are explicit placeholders; missing URLs are `null`.
- `src/routes/index.tsx`: the complete single-page portfolio, seven sections, project cards, public contact section, and page metadata.
- `src/components/portfolio/Hero.tsx`: the first screen with profile facts, Projects/Contact links, and a visitor selector.
- `src/components/portfolio/SiteHeader.tsx`: sticky section navigation and a keyboard-accessible mobile/tablet menu.
- `src/components/portfolio/AudiencePicker.tsx`: an accessible visitor selector that changes the welcome message.
- `src/components/portfolio/SectionHeading.tsx`: consistent section labels and headings.
- `src/components/portfolio/TiltCard.tsx`: subtle mouse-only card depth, disabled for reduced motion.
- `src/components/portfolio/RibbonCanvas.tsx`: decorative blue ribbon lines; pauses out of view and respects reduced motion.
- `src/styles.css`: shared dark navy/blue theme, restrained sea-green accent, typography, spacing, and focus styles.
- `src/routes/__root.tsx`: shared page shell, fonts, error screens, and stylesheet loading.
- `src/test/portfolio-content.test.ts`: checks academic facts, placeholders, and contact privacy.

Only the supplied LinkedIn destination is an external link. Project and GitHub URLs remain placeholders until supplied. Personal email, phone numbers, and home addresses are not shown. Certificate cards are samples, not credentials.
