# The Archer — Editorial Intelligence

A Next.js 14 conversion of the Figma editorial news dashboard design.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **next/font** (Inter + Newsreader via Google Fonts)
- **next/image** (optimized images)

## Project Structure

```
the-archer/
├── app/
│   ├── globals.css        # Global styles + Tailwind directives
│   ├── layout.tsx         # Root layout with fonts + metadata
│   └── page.tsx           # Home page entry point
├── components/
│   ├── FrontPage.tsx      # Main layout (client — manages sidebar state)
│   ├── TopNavBar.tsx      # Fixed top navigation bar
│   ├── SideNavBar.tsx     # Collapsible left sidebar
│   ├── AIInsightsPanel.tsx# Fixed right AI panel
│   ├── LeadStory.tsx      # Hero article card
│   ├── SideSnippets.tsx   # Right column snippets + trending
│   ├── SecondaryArticleCard.tsx  # 4-col grid article cards
│   └── MobileNavBar.tsx   # Bottom mobile navigation
├── lib/
│   └── data.ts            # Article/content data
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open** [http://localhost:3000](http://localhost:3000)

## Features

- ✅ Pixel-faithful conversion from the Figma HTML design
- ✅ Collapsible left sidebar (full ↔ icon-only)
- ✅ Responsive layout (desktop / tablet / mobile)
- ✅ Mobile bottom navigation bar
- ✅ Grayscale → color image hover effects
- ✅ AI Insights panel (fixed right)
- ✅ Optimized images via `next/image`
- ✅ Google Fonts loaded via `next/font` (zero layout shift)
- ✅ Material Symbols Outlined icon font
- ✅ Full TypeScript support
- ✅ Data separated into `lib/data.ts` for easy CMS integration

## Customization

- **Content**: Edit `lib/data.ts` to change articles, snippets, and trending topics
- **Colors**: All design tokens are in `tailwind.config.ts`
- **Fonts**: Swap fonts in `app/layout.tsx`
- **AI Panel**: Wire up `AIInsightsPanel.tsx` to a real API in the `Generate Deep Summary` button handler
