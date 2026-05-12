# Atomity Intelligence

Atomity Intelligence is a high-performance, scroll-triggered cloud cost optimization dashboard. Built as part of a frontend engineering challenge, this platform provides a unified view of Kubernetes cluster utilization and cloud billing data, enabling engineers to identify and act on savings opportunities in real-time.

---

## 🌳 The "Greenhouse" Aesthetic
For this implementation, we moved away from generic SaaS "dark mode" in favor of a unique **"Wedgwood Garden" botanical theme**. 
- **Deep Forest Green** backgrounds create a premium, calm environment for data analysis.
- **"Box Container" Design**: Inspired by modern architectural layouts, data is housed in stark white containers with heavy `24px` border-radii, providing clear visual hierarchy and a tactile "physical" feel.
- **High-Contrast Typography**: Uses the **Inter** typeface with **JetBrains Mono** for numerical data to ensure maximum readability.

## 🚀 Key Features (Option B)
This project implements the **Cloud Optimization Breakdown** (Option B) from the challenge brief.
- **Unified Billing**: Merges in-cluster CPU/Memory utilization with external cloud service billing (AWS/GCP/Azure).
- **Interactive Clusters**: Each cluster row is an interactive container that expands to reveal a granular breakdown of service-level costs and optimization potential.
- **Animated KPIs**: Live-calculating numbers provide immediate feedback on total savings and cost trends.

## 🛠 Technical Approach

### 1. Animation Craftsmanship
Powered by **Framer Motion**, the UI uses a "scroll-to-reveal" strategy:
- **Staggered Entry**: Cluster rows and cards enter the viewport with a subtle Y-axis offset and staggered delay, guiding the user's eye naturally.
- **Layout Transitions**: Expanding cluster rows use layout animations to shift surrounding content smoothly without "jank."
- **Accessibility**: A custom `useReducedMotion` hook automatically disables all non-essential movement for users with motion sensitivities.

### 2. Design Token Architecture
Located in `src/tokens/tokens.ts`, the system maps clean JavaScript keys to CSS variables. This allowed us to swap from a cyberpunk theme to the botanical theme in minutes by simply updating the variable definitions.

### 3. Data & Caching
- **Source**: Integrated with the [DummyJSON](https://dummyjson.com) API for user-centric data.
- **Transformation**: A deterministic `transformer.ts` utility maps random API responses into logical cloud infrastructure reports.
- **Caching**: Implemented via **TanStack Query** with a 5-minute `staleTime` to prevent redundant network requests and ensure a snappy user experience.

## 📐 Tradeoffs & Decisions
- **Custom Components**: Every UI element (cards, progress bars, toggles) was built from scratch using CSS-in-JS and Tailwind utilities to demonstrate deep CSS knowledge, avoiding the "generic" look of component libraries like MUI.
- **Deterministic Mocking**: Instead of purely random numbers, we use a seeded random function based on cluster IDs so that optimization metrics remain consistent across page refreshes.

## 🔮 Future Improvements
- **Live Billing Hooks**: Integration with real cloud provider APIs (AWS Cost Explorer / GCP Billing).
- **Forecasting Engine**: Using historical data to predict next month's "carbon footprint" and cost.
- **Multi-region Drills**: Map-based visualization of global cluster distribution.

---

## 💻 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```
