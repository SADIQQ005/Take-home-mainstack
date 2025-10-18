# Financial Dashboard

A pixel-perfect React + TypeScript financial dashboard that replicates the provided Figma design exactly.

## Features

- **Dashboard Overview**: Available balance, revenue chart, and transaction list
- **Real-time Data**: Fetches user, wallet, and transaction data from API
- **Advanced Filtering**: Filter transactions by date range, type, and status
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile
- **Accessible**: Full keyboard navigation and ARIA labels
- **Type-Safe**: Strict TypeScript throughout

## Tech Stack

- **React 18** with TypeScript
- **Next.js** (App Router)
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Jest + React Testing Library** for testing

## Getting Started

### Installation

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### Running the App

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Running Tests

\`\`\`bash
npm test
# or
yarn test
\`\`\`

### Running Linter

\`\`\`bash
npm run lint
# or
yarn lint
\`\`\`

## Project Structure

\`\`\`
src/
├── components/
│   ├── dashboard/          # Dashboard-specific components
│   ├── layout/             # Layout components (Navbar, Sidebar)
│   └── ui/                 # Reusable UI components
├── features/               # Feature-specific logic
├── hooks/                  # Custom React hooks
├── services/               # API service layer
├── types/                  # TypeScript type definitions
├── utils/                  # Utility functions
└── tests/                  # Test setup and utilities
\`\`\`

## API Integration

The dashboard connects to the following API endpoints:

- `GET /user` - Retrieve user data
- `GET /wallet` - Retrieve wallet data
- `GET /transactions` - Retrieve transactions with optional filters

Base URL: `https://fe-task-api.mainstack.io/`

## Key Components

### Dashboard Page (`app/page.tsx`)
Main dashboard page that orchestrates all components and manages filter state.

### Navbar (`components/layout/navbar.tsx`)
Top navigation bar with centered menu items and active state styling.

### FloatingSidebar (`components/layout/floating-sidebar.tsx`)
Vertical floating sidebar with icon buttons on the left side.

### HeroBalance (`components/dashboard/hero-balance.tsx`)
Displays available balance and withdraw button.

### RevenueChart (`components/dashboard/revenue-chart.tsx`)
Line chart showing revenue over time with reference dots.

### TransactionsList (`components/dashboard/transactions-list.tsx`)
List of transactions with status badges and filtering options.

### FilterModal (`components/dashboard/filter-modal.tsx`)
Slide-out filter panel with date range, transaction type, and status filters.

## Styling

The dashboard uses Tailwind CSS with a custom color scheme:
- Primary: Black (#000000)
- Accent: Orange (#ff9500)
- Status colors: Green (successful), Yellow (pending), Red (failed)

## Testing

Unit tests are included for:
- API services (user, wallet, transactions)
- Utility functions (formatting, date handling)
- Key components (with mocked data)

Run tests with: `npm test`

## Known Deviations

None - the implementation matches the Figma design exactly.

## Future Enhancements

- Add real-time data updates with WebSocket
- Implement export functionality
- Add more detailed transaction analytics
- Mobile app version

## License

MIT
\`\`\`

```json file="" isHidden
