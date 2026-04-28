# Plan: Savings Sprint Dashboard Implementation

Build a premium 'Savings Sprint' dashboard for TISCO My Wealth using Next.js, shadcn/ui, and Tailwind CSS.

## Objective
Create an interactive, branded dashboard at `/dash` featuring wealth growth visualization and a DCA projection tool.

## Key Files & Context
- `tailwind.config.ts`: For TISCO branding (#00337C, #ED1C24).
- `app/dash/page.tsx`: Main dashboard entry point.
- `components/wealth-graph.tsx`: Cumulative growth visualization.
- `components/dca-projection.tsx`: Interactive projection tool.

## Implementation Steps

### Phase 1: Initialization & Branding
1.  **Initialize Project:** Run `bunx shadcn-ui@latest init` to set up the project foundation.
2.  **Configure Colors:** Update `tailwind.config.ts` (or `globals.css` variables) with TISCO Blue (`#00337C`) and TISCO Red (`#ED1C24`).
3.  **Global Styles:** Set the background to `#F4F4F9` in `globals.css`.

### Phase 2: Component Installation
1.  Install required shadcn components:
    - `card`
    - `button`
    - `input`
    - `chart` (using Recharts)
    - `slider` (optional, for smoother interaction)
    - `label`

### Phase 3: Dashboard Layout (`app/dash/page.tsx`)
1.  Create the `/dash` route.
2.  Implement a layout with a professional header and the "Savings Sprint" title.
3.  Set up a grid system:
    - Top: Full-width Wealth Graph.
    - Bottom: DCA Projection Tool and potentially other widgets.

### Phase 4: Cumulative Wealth Graph
1.  Create `components/wealth-graph.tsx`.
2.  Generate mock data for 12 months (steady upward trend).
3.  Implement a `LineChart` using Recharts:
    - Smooth curves (`monotone`).
    - Minimalist grid lines.
    - TISCO Blue for the primary line.
    - Professional tooltips and axis labels.

### Phase 5: DCA Projection Tool
1.  Create `components/dca-projection.tsx`.
2.  **Logic:**
    - State for `monthlyContribution` (default 5,000 THB).
    - Function to calculate 5-year value: `total = contribution * ((1 + r)^n - 1) / r` (assuming a mock annual return `r` of 7%).
3.  **UI:**
    - Interactive input for monthly contribution with `+` and `-` buttons (steps of 1,000).
    - Display "Total Invested" vs "Potential Market Value".
4.  **Visualization:**
    - `BarChart` or `AreaChart` comparing the two values over the 5-year period.

### Phase 6: Final Polish
1.  Ensure all typography uses high-readability sans-serif fonts.
2.  Add hover effects and smooth transitions to interactive elements.
3.  Verify responsive design for mobile and desktop.

## Verification & Testing
- Navigate to `/dash` and verify layout.
- Test DCA tool interaction: ensure increment/decrement buttons update the projection correctly.
- Inspect the Wealth Graph for data accuracy and aesthetic alignment.
- Check Tailwind colors against TISCO branding requirements.
