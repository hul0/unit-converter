# 📚 Unit Converter - Documentation

## Table of Contents

1. [Overview](#overview)
2. [Quick Start](#quick-start)
3. [Features](#features)
4. [User Guide](#user-guide)
5. [Project Structure](#project-structure)
6. [Developer Guide](#developer-guide)
7. [Component Reference](#component-reference)
8. [Customization](#customization)
9. [Troubleshooting](#troubleshooting)

---

## Overview

**Unit Converter** is a powerful, mobile-first web application that allows you to convert between 30+ different unit categories with precision. Built with Next.js 14, TypeScript, and Tailwind CSS, it offers a seamless experience across all devices.

### Why Use This App?

✨ **30+ Categories**: From length and temperature to data storage and fuel economy  
🎨 **Beautiful UI**: Dark/light theme with smooth animations  
📱 **Mobile-First**: Optimized for all screen sizes (320px to 4K)  
🔧 **Custom Conversions**: Create your own conversion factors  
📊 **History Tracking**: Keep track of your recent conversions  
⚡ **Lightning Fast**: Instant calculations with zero lag  
🔒 **Privacy First**: All data stored locally in your browser

---

## Quick Start

### For Users

Simply visit the deployed app URL and start converting! No installation needed.

**First Time Setup:**
1. Open the app in your browser
2. Choose your preferred theme (light/dark)
3. Start searching or browsing categories
4. Enter values and watch them convert instantly!

### For Developers

#### Prerequisites

- Node.js 18+ or Bun runtime
- pnpm (recommended) or npm/yarn
- Basic knowledge of React/Next.js

#### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd unit-converter

# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

The app will be available at `http://localhost:3000`

---

## Features

### 🔢 30+ Conversion Categories

#### Common Conversions
- **Length**: Meters, feet, miles, kilometers, inches, yards, etc.
- **Temperature**: Celsius, Fahrenheit, Kelvin
- **Weight**: Kilograms, pounds, ounces, grams, tons, etc.
- **Volume**: Liters, gallons, cups, milliliters, etc.
- **Area**: Square meters, acres, hectares, square feet, etc.
- **Speed**: km/h, mph, m/s, knots, etc.
- **Time**: Seconds, minutes, hours, days, weeks, years

#### Energy & Power
- **Energy**: Joules, calories, kilowatt-hours, BTU
- **Power**: Watts, horsepower, kilowatts
- **Fuel Economy**: MPG, L/100km, km/L

#### Data & Digital
- **Data Storage**: Bytes, KB, MB, GB, TB, PB
- **Data Transfer Rate**: bps, Kbps, Mbps, Gbps
- **Number Base**: Binary, Octal, Decimal, Hexadecimal
- **Typography**: Points, pixels, ems, inches

#### Physics
- **Pressure**: Pascal, PSI, bar, atmosphere, mmHg
- **Force**: Newtons, pound-force, dynes
- **Torque**: Newton-meters, pound-feet
- **Density**: kg/m³, g/cm³, lb/ft³
- **Angle**: Degrees, radians, gradians
- **Frequency**: Hertz, kilohertz, megahertz, gigahertz

#### Electrical
- **Current**: Amperes, milliamperes, microamperes
- **Voltage**: Volts, millivolts, kilovolts
- **Resistance**: Ohms, kilohms, megohms
- **Capacitance**: Farads, microfarads, picofarads
- **Inductance**: Henries, millihenries, microhenries

#### Light & Sound
- **Luminance**: cd/m², nits, foot-lamberts
- **Illuminance**: Lux, foot-candles
- **Sound**: Decibels (various scales)

#### Other
- **Cooking**: Cups, tablespoons, teaspoons, etc.
- **Shoe Size**: US, UK, EU, CM conversions
- **Magnetic Flux**: Weber, Maxwell
- **Radioactivity**: Becquerel, Curie

### 🎨 Theme System

- **Light Mode**: Easy on the eyes during daytime
- **Dark Mode**: Perfect for night-time use
- **System Mode**: Automatically matches your device preference
- Smooth theme transitions with no flicker

### 🔍 Smart Search

- Instant search across all converters
- Search by category name or description
- Keyboard-friendly interface
- Mobile-optimized dropdown

### 📂 Category Filtering

- Browse by category groups
- Select multiple categories
- Quick clear filters
- Mobile: Horizontal scroll for easy navigation
- Desktop: Wrapped layout for maximum visibility

### 🎯 Custom Conversions

Create your own conversion factors for specialized needs:

- **Currency conversions** (USD to EUR, etc.)
- **Custom units** for your industry
- **Specialized measurements**
- **Company-specific conversions**

Example: Create "Your Salary/hour to Coffee Cups" conversion!

### 📜 Conversion History

- Automatic tracking of all conversions
- Timestamp with relative time display
- Quick delete individual entries
- Clear all history option
- Stored locally (privacy-first)

### 📱 Mobile-First Design

- **Touch-optimized**: 44px minimum touch targets
- **Responsive typography**: 16px base on mobile
- **Adaptive layouts**: Stack on mobile, grid on desktop
- **Swipe gestures**: Horizontal scroll on category filters
- **Performance**: Optimized for 3G networks

---

## User Guide

### Basic Conversion

1. **Find Your Converter**
   - Use the search bar at the top
   - Or click "Show categories" to browse
   - Or scroll through all converters

2. **Enter Your Value**
   - Type the number you want to convert
   - The result updates instantly

3. **Select Units**
   - Choose your "From" unit from the dropdown
   - Choose your "To" unit from the dropdown
   - Click the swap button ↔️ to reverse units

4. **View Result**
   - See the conversion result in real-time
   - Result shown at bottom: "X unit = Y unit"

### Advanced Features

#### Creating Custom Conversions

1. Click the **"Create Custom"** button (top right)
2. Fill in the form:
   - **Conversion Name**: e.g., "USD to EUR"
   - **From Unit**: e.g., "US Dollar"
   - **From Symbol**: e.g., "$"
   - **To Unit**: e.g., "Euro"
   - **To Symbol**: e.g., "€"
   - **Factor**: How many "To" units = 1 "From" unit (e.g., 0.92)
3. Click **"Save Conversion"**
4. Your custom converter appears at the top!

**Example Custom Conversions:**
- Bitcoin to USD
- Your hourly rate to monthly income
- Hectares to football fields
- Calories to exercise minutes

#### Using Conversion History

1. Click the **"History"** button (top right)
2. View all your recent conversions
3. See timestamps (e.g., "2m ago", "5h ago")
4. Delete individual entries with the 🗑️ button
5. Clear all history with "Clear" button

#### Filtering by Category

1. Click **"Show categories"** button
2. Browse category groups:
   - Common (everyday units)
   - Energy & Power
   - Data & Digital
   - Physics
   - Electrical
   - Light & Sound
   - Other
3. Click any category badge to filter
4. Select multiple categories
5. Click "Clear all" to reset

### Mobile Tips

📱 **Swipe left/right** on category badges to see more  
🔍 **Tap search bar** for full converter list  
↔️ **Tap swap button** to reverse units quickly  
🎨 **Long-press theme button** for quick access  
📊 **Swipe up history** to see older conversions

### Keyboard Shortcuts

- **Tab**: Navigate between inputs
- **Enter**: Move to next field
- **Escape**: Close search/dialogs
- **Arrow keys**: Navigate dropdown options

---

## Project Structure

```
.
├── app/                          # Next.js 14 App Router
│   ├── globals.css              # Global styles and theme variables
│   ├── layout.tsx               # Root layout with theme provider
│   ├── loading.tsx              # Loading state component
│   └── page.tsx                 # Main page (home)
│
├── components/                   # React components
│   ├── category-filter.tsx      # Category filtering UI
│   ├── converter-card.tsx       # Individual converter component
│   ├── converter-grid.tsx       # Grid layout for converters
│   ├── custom-converter-card.tsx # Custom conversion display
│   ├── custom-converter-dialog.tsx # Dialog for creating custom conversions
│   ├── history-panel.tsx        # Conversion history sidebar
│   ├── search-bar.tsx           # Smart search component
│   ├── theme-provider.tsx       # Theme context provider
│   ├── theme-toggle.tsx         # Theme switcher component
│   └── ui/                      # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── sheet.tsx
│       ├── badge.tsx
│       └── ... (other UI primitives)
│
├── hooks/                        # Custom React hooks
│   ├── use-mobile.ts            # Mobile device detection
│   └── use-toast.ts             # Toast notification system
│
├── lib/                          # Core business logic
│   ├── converters.ts            # All conversion logic & categories
│   ├── storage.ts               # LocalStorage helpers
│   └── utils.ts                 # Utility functions
│
├── public/                       # Static assets
│   ├── apple-icon.png           # iOS home screen icon
│   ├── icon.svg                 # App icon (SVG)
│   ├── icon-dark-32x32.png      # Dark theme favicon
│   ├── icon-light-32x32.png     # Light theme favicon
│   └── ...
│
├── components.json              # shadcn/ui configuration
├── next.config.mjs              # Next.js configuration
├── package.json                 # Dependencies
├── pnpm-lock.yaml              # Lock file
├── postcss.config.mjs           # PostCSS config
└── tsconfig.json                # TypeScript configuration
```

### Key Files Explained

#### `app/page.tsx`
Main application page containing:
- Search bar integration
- Category filter state management
- Custom conversions state
- Converter grid display
- Responsive layout orchestration

#### `lib/converters.ts`
Core conversion engine:
- All 30+ conversion categories
- Unit definitions with symbols
- Conversion formulas
- Special conversions (temperature, fuel, shoe sizes)
- Search functionality

#### `lib/storage.ts`
LocalStorage management:
- Conversion history CRUD operations
- Custom conversions CRUD operations
- Type-safe storage helpers
- Automatic serialization/deserialization

#### `components/converter-card.tsx`
Reusable converter component:
- Input value handling
- Unit selection dropdowns
- Swap functionality
- Real-time conversion
- History tracking integration

---

## Developer Guide

### Architecture Overview

```
┌─────────────────────────────────────────┐
│          Next.js App Router             │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │         page.tsx (Main)           │  │
│  └───────────────────────────────────┘  │
│                  │                      │
│     ┌────────────┼────────────┐         │
│     │            │            │         │
│  ┌──▼───┐   ┌───▼──┐    ┌───▼───┐       │
│  │Search│   │Filter│    │History│       │
│  └──┬───┘   └───┬──┘    └───┬───┘       │
│     │           │            │          │
│  ┌──▼───────────▼────────────▼───┐      │
│  │      ConverterGrid            │      │
│  │  ┌──────────────────────┐     │      │
│  │  │  ConverterCard (×30) │     │      │
│  │  └──────────────────────┘     │      │
│  └───────────────────────────────┘      │
│                  │                      │
│         ┌────────▼────────┐             │
│         │  lib/converters │             │
│         │  lib/storage    │             │
│         └─────────────────┘             │
└─────────────────────────────────────────┘
```

### State Management

The app uses **React state** with **localStorage** for persistence:

1. **Component State** (useState)
   - Input values
   - Selected units
   - UI toggles

2. **LocalStorage** (via lib/storage.ts)
   - Conversion history
   - Custom conversions
   - Theme preference (next-themes)

### Adding a New Conversion Category

**Step 1:** Define units in `lib/converters.ts`

```typescript
// Add to CONVERTERS object
myCategory: {
  name: "My Category",
  description: "Convert my custom units",
  units: {
    unit1: {
      name: "Unit One",
      symbol: "U1",
      ratio: 1  // Base unit
    },
    unit2: {
      name: "Unit Two", 
      symbol: "U2",
      ratio: 0.5  // 1 U1 = 0.5 U2
    }
  }
}
```

**Step 2:** Add to ALL_CONVERTERS array

```typescript
export const ALL_CONVERTERS = [
  // ... existing converters
  { key: "mycategory", category: CONVERTERS.myCategory }
]
```

**Step 3:** (Optional) Add to category groups in `category-filter.tsx`

```typescript
const CATEGORY_GROUPS = {
  // ... existing groups
  "My Group": ["mycategory"]
}
```

Done! Your new category appears automatically.

### Adding Special Conversions

For non-linear conversions (like temperature), create a custom function:

```typescript
// In lib/converters.ts
export function convertMySpecial(
  value: number,
  from: string,
  to: string
): number {
  // Custom conversion logic
  if (from === "A" && to === "B") {
    return value * 2 + 10
  }
  // ... more cases
  return value
}
```

Then use `isSpecial` flag in converter definition.

### Styling System

The app uses **Tailwind CSS** with **CSS Variables** for theming:

#### Theme Variables (globals.css)

```css
:root {
  --background: oklch(0.98 0.01 70);
  --foreground: oklch(0.15 0.02 250);
  --primary: oklch(0.35 0.12 280);
  /* ... more variables */
}

.dark {
  --background: oklch(0.12 0.01 250);
  --foreground: oklch(0.95 0.01 70);
  /* ... dark theme overrides */
}
```

#### Using Theme Variables

```tsx
<div className="bg-background text-foreground border-border">
  <button className="bg-primary text-primary-foreground">
    Click me
  </button>
</div>
```

#### Responsive Design Pattern

```tsx
// Mobile-first approach
<div className="
  p-4              /* mobile: 1rem padding */
  sm:p-6           /* tablet: 1.5rem */
  lg:p-8           /* desktop: 2rem */
  
  grid-cols-1      /* mobile: single column */
  sm:grid-cols-2   /* tablet: 2 columns */
  xl:grid-cols-3   /* desktop: 3 columns */
">
```

#### Breakpoints

- `sm`: 640px (tablet)
- `md`: 768px (landscape tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px (large desktop)
- `2xl`: 1536px (4K)

### Performance Optimization

#### 1. Memoization

```typescript
// In converter-grid.tsx
const converters = useMemo(() => {
  // Expensive computation
  return computedValue
}, [dependencies])
```

#### 2. Lazy Loading

```typescript
// For heavy components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Skeleton />
})
```

#### 3. Debouncing

```typescript
// For search input
const debouncedSearch = useMemo(
  () => debounce((value) => search(value), 300),
  []
)
```

### Testing

#### Unit Tests (Recommended Setup)

```bash
# Install testing libraries
pnpm add -D @testing-library/react @testing-library/jest-dom jest

# Test conversion functions
import { convertUnits } from '@/lib/converters'

test('converts meters to feet', () => {
  const result = convertUnits(1, 
    { ratio: 1 }, 
    { ratio: 3.28084 }
  )
  expect(result).toBeCloseTo(3.28084, 4)
})
```

#### E2E Tests (Playwright)

```bash
pnpm add -D @playwright/test

# tests/conversion.spec.ts
test('basic conversion flow', async ({ page }) => {
  await page.goto('/')
  await page.fill('input[type="number"]', '100')
  await page.selectOption('select', 'feet')
  // Assert result appears
})
```

---

## Component Reference

### ConverterCard

Main conversion component for individual categories.

**Props:**
- `title` (string): Category name
- `description` (string): Category description
- `units` (object): Unit definitions
- `onConvert` (function): Conversion function
- `categoryKey` (string): Unique identifier
- `isSpecial` (boolean): Flag for special conversions

**Example:**
```tsx
<ConverterCard
  title="Length"
  description="Convert length units"
  units={lengthUnits}
  onConvert={convertLength}
  categoryKey="length"
/>
```

**Features:**
- Real-time conversion
- Unit swap functionality
- Mobile-responsive layout
- Auto-history tracking

### SearchBar

Smart search with dropdown results.

**Props:**
- `onSelect` (function): Called when converter selected
- `selectedConverter` (string): Currently selected key
- `onClearFilter` (function): Clear filter callback

**Features:**
- Fuzzy search
- Click-outside to close
- Keyboard navigation
- Mobile-optimized dropdown

### CategoryFilter

Category filtering with grouped badges.

**Props:**
- `selectedCategories` (string[]): Selected category keys
- `onToggle` (function): Toggle category selection
- `onClear` (function): Clear all selections

**Features:**
- Category groups
- Mobile: horizontal scroll
- Desktop: wrapped layout
- Active state styling

### HistoryPanel

Sidebar showing conversion history.

**Props:** None (uses internal state)

**Features:**
- Automatic tracking
- Relative timestamps
- Individual delete
- Clear all functionality
- Sheet/drawer UI pattern

### CustomConverterDialog

Dialog for creating custom conversions.

**Props:**
- `onSave` (function): Called with new conversion

**Features:**
- Form validation
- Mobile-responsive inputs
- Auto-generates unique IDs
- Persists to localStorage

### ThemeToggle

Theme switcher dropdown.

**Features:**
- Light/Dark/System modes
- Persists preference
- No flash on load
- Icon per mode

---

## Customization

### Changing Colors

Edit `app/globals.css`:

```css
:root {
  /* Primary brand color */
  --primary: oklch(0.35 0.12 280);  /* Purple */
  
  /* Change to blue */
  --primary: oklch(0.35 0.12 220);
  
  /* Change to green */
  --primary: oklch(0.35 0.12 140);
}
```

**OKLCH Color Picker:** https://oklch.com

### Adding Your Logo

Replace files in `public/`:
- `icon.svg` - Main icon
- `apple-icon.png` - iOS home screen (180×180)
- `icon-dark-32x32.png` - Dark theme favicon
- `icon-light-32x32.png` - Light theme favicon

Update `app/layout.tsx`:
```tsx
export const metadata = {
  title: "Your App Name",
  description: "Your description",
  // ... more metadata
}
```

### Custom Fonts

1. Add font files to `public/fonts/`
2. Update `globals.css`:

```css
@font-face {
  font-family: 'MyFont';
  src: url('/fonts/myfont.woff2');
}

body {
  font-family: 'MyFont', sans-serif;
}
```

### Modifying Layout

**Change max width:**
```tsx
// In page.tsx
<div className="container max-w-7xl">  {/* default */}
<div className="container max-w-6xl">  {/* narrower */}
<div className="container max-w-full">  {/* full width */}
```

**Change grid columns:**
```tsx
// In converter-grid.tsx
<div className="grid-cols-1 md:grid-cols-2 xl:grid-cols-3">  {/* default */}
<div className="grid-cols-1 md:grid-cols-3 xl:grid-cols-4">  {/* more columns */}
```

### Adding Analytics

```tsx
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_APP_NAME="My Unit Converter"
NEXT_PUBLIC_API_URL="https://api.example.com"
```

Use in code:
```tsx
const appName = process.env.NEXT_PUBLIC_APP_NAME
```

---

## Troubleshooting

### Common Issues

#### Issue: Theme flashes on page load

**Solution:** Ensure theme-provider is in layout.tsx:
```tsx
<ThemeProvider attribute="class" defaultTheme="system">
  {children}
</ThemeProvider>
```

#### Issue: Conversions not appearing in history

**Solution:** Check localStorage is enabled:
```typescript
// Test in browser console
localStorage.setItem('test', 'value')
localStorage.getItem('test')  // should return 'value'
```

#### Issue: Custom conversions disappearing

**Solution:** Check browser storage quota:
```javascript
// Browser console
navigator.storage.estimate().then(console.log)
```

#### Issue: Mobile layout broken

**Solution:** Clear cache and ensure viewport meta tag:
```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

#### Issue: Search not working

**Solution:** Check fuzzy search algorithm in `lib/converters.ts`:
```typescript
export function searchConverters(query: string) {
  // Ensure toLowerCase() is working
  const normalized = query.toLowerCase().trim()
  // ...
}
```

### Performance Issues

#### Slow initial load

1. Check bundle size: `pnpm build && pnpm analyze`
2. Enable image optimization
3. Use dynamic imports for heavy components

#### Sluggish conversions

1. Add debouncing to input handlers
2. Use memoization for expensive calculations
3. Check for unnecessary re-renders with React DevTools

### Browser Compatibility

**Supported Browsers:**
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS 14+, Android 8+)

**Known Issues:**
- IE11: Not supported (use modern browsers)
- Safari < 14: Some CSS features missing
- Android < 8: May have rendering issues

### Getting Help

1. **Check browser console** for error messages
2. **Clear cache** and reload (Ctrl+Shift+R / Cmd+Shift+R)
3. **Test in incognito** mode to rule out extensions
4. **Check GitHub issues** for similar problems
5. **Create detailed bug report** with:
   - Browser & version
   - Steps to reproduce
   - Screenshot/screen recording
   - Console errors

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
pnpm add -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

Or connect your GitHub repo to Vercel dashboard.

### Netlify

```bash
# Build command
pnpm build

# Publish directory
.next
```

Create `netlify.toml`:
```toml
[build]
  command = "pnpm build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN pnpm install
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

### Environment Setup

Production `.env.production`:
```env
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NODE_ENV=production
```

---

## Best Practices

### Code Organization

✅ **Do:**
- Keep components small and focused
- Use TypeScript for type safety
- Extract reusable logic to hooks
- Comment complex algorithms

❌ **Don't:**
- Mix business logic with UI components
- Use inline styles (use Tailwind classes)
- Ignore TypeScript errors
- Create deeply nested components

### Performance

✅ **Do:**
- Use React.memo for expensive components
- Implement virtual scrolling for long lists
- Optimize images (use next/image)
- Lazy load off-screen components

❌ **Don't:**
- Pass new object/array references as props
- Render all converters at once
- Use heavy libraries for simple tasks
- Ignore bundle size

### Accessibility

✅ **Do:**
- Use semantic HTML
- Add ARIA labels to icon buttons
- Ensure keyboard navigation works
- Test with screen readers
- Maintain proper color contrast

❌ **Don't:**
- Use divs for buttons
- Forget alt text on images
- Rely solely on color for information
- Create keyboard traps

### Security

✅ **Do:**
- Sanitize user input
- Use environment variables for secrets
- Keep dependencies updated
- Implement CSP headers

❌ **Don't:**
- Store sensitive data in localStorage
- Trust user input blindly
- Expose API keys in client code
- Use deprecated packages

---

## API Reference

### Conversion Functions

#### convertUnits()

```typescript
function convertUnits(
  value: number,
  fromUnit: { ratio: number },
  toUnit: { ratio: number }
): number
```

**Example:**
```typescript
const meters = { ratio: 1 }
const feet = { ratio: 3.28084 }
convertUnits(10, meters, feet)  // 32.8084
```

#### convertTemperature()

```typescript
function convertTemperature(
  value: number,
  from: string,  // "celsius" | "fahrenheit" | "kelvin"
  to: string
): number
```

**Example:**
```typescript
convertTemperature(0, "celsius", "fahrenheit")  // 32
convertTemperature(100, "celsius", "kelvin")    // 373.15
```

### Storage Functions

#### addToHistory()

```typescript
function addToHistory(entry: {
  category: string
  fromValue: number
  fromUnit: string
  fromSymbol: string
  toValue: number
  toUnit: string
  toSymbol: string
}): void
```

#### getHistory()

```typescript
function getHistory(): HistoryEntry[]
```

#### saveCustomConversion()

```typescript
function saveCustomConversion(data: {
  name: string
  fromUnit: string
  fromSymbol: string
  toUnit: string
  toSymbol: string
  factor: number
}): CustomConversion
```

---

## FAQ

**Q: Can I use this offline?**  
A: Yes! Once loaded, most features work offline. Only initial load requires internet.

**Q: Where is my data stored?**  
A: All data (history, custom conversions, theme) is stored in your browser's localStorage. Nothing is sent to servers.

**Q: Can I export my conversion history?**  
A: Not yet, but it's planned! You can manually copy from localStorage for now.

**Q: How accurate are the conversions?**  
A: Very accurate! We use industry-standard conversion factors with up to 10 significant digits.

**Q: Can I suggest new conversion categories?**  
A: Absolutely! Open an issue on GitHub or create a custom conversion.

**Q: Is there a mobile app?**  
A: The web app works great on mobile! You can "Add to Home Screen" for an app-like experience.

**Q: Can I use this commercially?**  
A: Check the LICENSE file. (Add your license choice)

**Q: How do I report bugs?**  
A: Open a GitHub issue with details, screenshots, and steps to reproduce.

---

## Changelog

### Version 1.0.0 (Current)
- ✨ Initial release
- 30+ conversion categories
- Dark/light theme
- Custom conversions
- Conversion history
- Mobile-first responsive design
- Search and filtering

### Planned Features

**v1.1.0**
- Export history as CSV/JSON
- Bulk custom conversion import
- More keyboard shortcuts
- PWA support (offline mode)

**v1.2.0**
- Currency conversion with live rates
- Unit comparison charts
- Calculator mode
- Advanced precision settings

**v2.0.0**
- User accounts (optional)
- Sync across devices
- Shared conversion links
- API for developers

---

## Contributing

We welcome contributions! Here's how:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes**
4. **Write tests** (if applicable)
5. **Commit**: `git commit -m "Add amazing feature"`
6. **Push**: `git push origin feature/amazing-feature`
7. **Open a Pull Request**

### Contribution Guidelines

- Follow existing code style
- Write meaningful commit messages
- Update documentation
- Add tests for new features
- Keep PRs focused (one feature/fix per PR)

---

## License



Copyright 2025 Rupam Ghosh

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.


---

## Credits

**Built with:**
- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Lucide Icons](https://lucide.dev/) - Icon library
- [next-themes](https://github.com/pacocoursey/next-themes) - Theme management

**Inspired by:**
- UnitConverters.net
- Google's built-in converter
- Various mobile converter apps

---

## Support

💬 **Questions?** Open a GitHub discussion  
🐛 **Bug?** Open a GitHub issue  
💡 **Feature idea?** Open a GitHub issue  
📧 **Email:** [hulo@hulobiral.online]  
🐦 **Twitter:** [@hulocyber]

---

*Last updated: December 15, 2025*
