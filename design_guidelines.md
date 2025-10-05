# Design Guidelines: Argentine Trading Bot Platform

## Design Approach

**Selected Approach:** Design System (Material Design + Financial UI Patterns)

**Justification:** Trading platforms demand information-dense layouts, real-time data clarity, and functional efficiency over aesthetic experimentation. Drawing inspiration from Bloomberg Terminal's data density, Robinhood's modern accessibility, and TradingView's chart-first approach.

**Core Principles:**
- Data clarity and scanability above all
- Professional credibility through restrained design
- Instant visual feedback for market movements
- Efficient information architecture for quick decision-making

---

## Color Palette

### Dark Mode (Primary)
- **Background Base:** 222 15% 10% (deep charcoal)
- **Surface Elevated:** 222 12% 14% (card backgrounds)
- **Surface Hover:** 222 10% 18% (interactive states)
- **Text Primary:** 0 0% 98% (high contrast white)
- **Text Secondary:** 0 0% 65% (muted information)

### Semantic Colors (Market-Standard)
- **Bullish/Positive:** 142 76% 36% (vibrant green for gains)
- **Bearish/Negative:** 0 84% 60% (strong red for losses)
- **Neutral/Unchanged:** 45 5% 55% (gray for no change)
- **Brand Primary:** 215 85% 55% (trustworthy blue for CTAs)
- **Warning/Alert:** 38 92% 50% (amber for important notifications)

### Chart Colors
- **Chart Grid:** 222 10% 25% (subtle division lines)
- **Volume Bars:** 215 20% 40% (muted blue)
- **Moving Averages:** Use 280 70% 60% (purple), 160 60% 50% (teal), 35 85% 55% (orange) for MA lines

---

## Typography

**Primary Font:** "Inter" (Google Fonts) - exceptional legibility for data
**Monospace Font:** "JetBrains Mono" - for prices and numeric displays

### Type Scale
- **Dashboard Headers:** text-2xl font-semibold (portfolio overview, section titles)
- **Data Labels:** text-sm font-medium tracking-wide uppercase (table headers, metric labels)
- **Primary Data:** text-lg font-semibold (current prices, large numbers)
- **Numeric Displays:** font-mono text-base (ticker prices, percentage changes)
- **Body Text:** text-sm (descriptions, help text)
- **Micro Data:** text-xs (timestamps, minor details)

---

## Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, and 8** exclusively
- Micro spacing: p-2, gap-2 (tight data rows)
- Standard spacing: p-4, gap-4 (card padding, form fields)
- Section spacing: p-6, gap-6 (between major components)
- Large spacing: p-8, mb-8 (dashboard margins, hero sections)

**Grid Structure:**
- **Main Dashboard:** 12-column grid with sidebar (3 cols) + main content (9 cols) on desktop
- **Responsive Breakpoints:** Single column mobile → 2-column tablet → full multi-column desktop
- **Container Max-Width:** max-w-screen-2xl (financial apps need horizontal space for data)

---

## Component Library

### Navigation
- **Top Bar:** Fixed header with logo, market status indicator (live/delayed), account balance, notifications icon
- **Sidebar:** Collapsible navigation with icons + labels for Dashboard, Mercado (Market), Portfolio, Alertas (Alerts), Simulador (Simulator)
- **Tab Navigation:** For switching between Acciones (Stocks), Bonos (Bonds), CEDEARs, Letras within market view

### Data Display Components

**Market Overview Cards:**
- Compact cards (rounded-lg border bg-surface) displaying key indices
- Large ticker symbol (text-xl font-bold)
- Price in monospace font
- Percentage change with colored pill badges (rounded-full px-3 py-1)
- Mini sparkline chart (subtle line showing 24h movement)

**Watchlist Table:**
- Dense table with hover states
- Columns: Ticker | Nombre | Último | Cambio | %Cambio | Volumen | Gráfico
- Sortable headers with arrow indicators
- Color-coded change columns (green/red text)
- Sticky header on scroll

**Trading Chart Panel:**
- Full-width interactive chart (use TradingView lightweight-charts or similar)
- Time period selector (1D, 1S, 1M, 3M, 1A, TODO)
- Chart type toggle (candlestick, line, area)
- Technical indicators overlay menu
- Chart occupies 60% of main content area height

**Portfolio Summary:**
- Grid layout showing Total Valor, Rendimiento, Ganancia/Pérdida
- Each metric in a card with large number + trend indicator
- Donut chart for asset allocation
- Recent transactions list below

### Interactive Elements

**Buy/Sell Panel:**
- Side panel or modal with clear BUY (green) / SELL (red) action buttons
- Input fields: Cantidad (shares), Precio Límite (limit price)
- Real-time calculation of total cost
- Confirmation step with order summary

**Alert Configuration:**
- Toggle switches for enable/disable
- Input fields for price thresholds
- Dropdown for notification method (email, push, SMS)
- List view of active alerts with edit/delete actions

**Simulation Controls:**
- Virtual balance display (large, prominent)
- Reset simulation button (outline, secondary)
- Performance metrics vs real portfolio comparison

### Forms & Inputs
- **Text Inputs:** Dark background (bg-surface-hover), light border, rounded-md, p-3
- **Dropdowns:** Custom styled with icon indicators
- **Number Inputs:** Monospace font, increment/decrement buttons
- **Search Bar:** Prominent in market view with autocomplete dropdown

### Feedback Elements
- **Success Toasts:** Green background with checkmark icon (top-right position)
- **Error Alerts:** Red border-l-4 with error icon and message
- **Loading States:** Skeleton screens for data tables, spinner for charts
- **Real-time Updates:** Subtle pulse animation on price changes

---

## Animations

**Minimal, Purposeful Motion:**
- Price change flash: Quick 200ms green/red background pulse when value updates
- Hover transitions: 150ms ease-in-out for buttons and cards
- Chart animations: Smooth 500ms line drawing on load
- NO scroll-triggered animations, NO decorative motion

---

## Images

**Hero Section:**
- **No traditional hero** - Trading apps prioritize immediate data access
- Instead: Large market overview banner showing MERVAL index performance with live ticker
- Background: Subtle gradient from bg-base to bg-surface, minimal abstract financial pattern overlay

**Informational Graphics:**
- Educational tooltips with simple icon illustrations
- Empty state graphics for portfolio (when no positions held)
- Placeholder charts for simulation mode

**Asset Logos:**
- Use company logos/icons for stocks (fetched from API or use placeholder icon set)
- Bond type icons (government, corporate) as SVG sprites

---

## Accessibility & Responsive Design

- **Dark Mode Only:** Optimized for extended viewing sessions
- **High Contrast:** Ensure all text meets WCAG AA standards (4.5:1 minimum)
- **Keyboard Navigation:** Full tab order through all interactive elements
- **Mobile Experience:** Simplified single-column layout with swipeable tabs, bottom navigation bar
- **Data Tables:** Horizontal scroll with pinned first column on mobile

---

## Page-Specific Layouts

**Dashboard (Landing):**
- Top: Market status banner with key indices
- Left sidebar: Navigation menu
- Main area: 3-column metric cards → watchlist table → portfolio summary
- Right sidebar: Quick trade panel + recent alerts

**Mercado (Market View):**
- Tabbed interface for asset classes
- Left: Asset list/table (40% width)
- Right: Selected asset details with chart (60% width)
- Bottom: News feed or related assets

**Portfolio:**
- Summary cards at top
- Holdings table with expandable rows for transaction history
- Performance chart showing portfolio value over time
- Asset allocation visualization

**Simulador (Simulator):**
- Prominent virtual balance display
- Side-by-side comparison: simulated vs real market
- Practice trade form with instant feedback
- Educational tips in sidebar

---

**Design System Reference:** Material Design for component behavior, customized with financial industry color standards and data-density requirements.