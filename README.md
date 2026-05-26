# KoinX - Tax Loss Harvesting Tool

A premium, responsive React-based Tax Loss Harvesting interface built for the KoinX Frontend Intern Assignment.

## Features

- **Dynamic Capital Gains Overview**: Displays pre and post-harvesting capital gains (STCG and LTCG) with real-time updates.
- **Interactive Holdings Table**: 
  - Real-time selection/deselection of assets.
  - Sorting by Asset, Price, and Gains.
  - "View All" functionality to expand/collapse the list.
  - Mobile responsive layout.
- **Tax Savings Logic**: Automatically calculates and displays potential tax savings when realized gains are reduced through harvesting.
- **Premium UI**: Dark-themed dashboard with glassmorphism, smooth animations (Framer Motion), and a sleek fintech aesthetic.
- **Mock API Integration**: Simulates data fetching with loading states and realistic dummy responses.

## Tech Stack

- **Framework**: React 19 (Vite)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Styling**: Vanilla CSS (with modern CSS variables and Flexbox/Grid)
- **State Management**: React Hooks (useState, useEffect, useMemo)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd tax-loss-harvesting-assignment
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

## Assumptions

- **Currency**: All amounts are formatted in INR (₹) as per the requirement.
- **Savings Logic**: Tax savings are calculated as the difference between initial realized gains and current realized gains after harvesting selections.
- **API Mocking**: Data is loaded from a local mock file with a simulated delay to demonstrate loader states.
- **Asset Selection**: "Amount to Sell" is automatically populated with the total holding amount when a row is selected.

## Screenshots

![Final UI](C:\Users\piyus\.gemini\antigravity\brain\af2cc91e-0f62-480a-a89f-7114fb56ba84\tax_loss_harvesting_full_page_1776522669333.png)

---
*Built by Antigravity AI for KoinX*
