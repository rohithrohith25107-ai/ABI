# Abi's Restaurant (QuickBite Demo Application)

A premium, interactive, and responsive frontend-only food delivery web application mockup. This project simulates an end-to-end food delivery service complete with customer logins, restaurant listings, order carts, payment processing, live delivery executive milestone tracking, and a site management dashboard for administrators.

All state transitions, checkout operations, and configuration settings persist dynamically via React Context and `localStorage` — no active external backend database is required.

---

## 🚀 Key Features

1. **Preconfigured Demo Logins**:
   - Access any of the **5 distinct customer profiles** (`abi`, `rohit`, `priya`, `rahul`, `kiran`) or the site **Admin Portal** (`admin`).
   - Clickable suggestion buttons on the login screen automatically fill credentials for fast testing.
   - Default Password for all accounts: `2006`.

2. **Advanced Payment & Pricing Breakdowns**:
   - **MRP Discount Visuals**: Displays crossed-out original MRP totals next to active selling prices (representing a flat 20% discount).
   - **Cash on Delivery handling fee**: Appends a ₹12 surcharge if Cash on Delivery is selected.
   - **UPI & Credit Card Coupon Codes**: Input fields supporting validations for coupon codes:
     - `UPI50`: Flat ₹50 off (UPI only).
     - `CARD100`: Flat ₹100 off on food values above ₹400 (Card only).
     - Resets applied coupons automatically if payment shifts to COD.
   - **Animated Fake UPI QR Scanner**: Mock scanner that projects a pulsing laser scanning line sliding vertically over a QR code vector.
   - **Graphical Credit Card Interface**: Dynamic digital card layout that populates credit card credentials in real-time as they are typed.

3. **Live Countdown Trackers**:
   - Live milestone timers ticking down from **2:10** per stage (*Placed* ➔ *Confirmed* ➔ *Preparing* ➔ *Out for Delivery* ➔ *Delivered*).
   - Reaching `0:00` triggers automatic status progression.

4. **Printable Retail Receipts**:
   - Print buttons on the Customer Status sheet and Admin Details log compile typewriter-style checkout invoices and call `window.print()`.

5. **Multi-Role Dashboards**:
   - **Customer View**: Browse menus, filter items (veg/non-veg), place orders, and submit post-delivery star ratings/reviews.
   - **Restaurant Owner View**: Modify item listings, update descriptions, add new food assets, and edit prices.
   - **Delivery Executive View**: Review assignments, call customers, inspect street maps, and manually check milestones.
   - **Admin Management View**: Inspect total sales revenue, active deliveries, order history tables, customer addresses, and print invoices.

---

## 🛠️ Tech Stack & Architecture

- **Build Tool**: Vite + TypeScript
- **Framework**: React 18 + React Router (v6)
- **Styling**: Tailwind CSS (v4 theme configuration)
- **Icons**: Lucide React
- **State Engines**: React Context API + LocalStorage caching

---

## 📦 Installation & Getting Started

Follow these steps to run the repository on your local computer:

### 1. Clone the Project
```bash
git clone https://github.com/rohithrohith25107-ai/ABI.git
cd ABI
```

### 2. Install Package Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```

The application will launch on your local host:
👉 **[http://localhost:5173/](http://localhost:5173/)**

---

## 🔑 Login Credentials Summary

All demo accounts share the password: **`2006`**

| Role | Username / Email | Password | Dashboard Access |
| :--- | :--- | :--- | :--- |
| **Customer** | `abi` | `2006` | Browse and Order meals |
| **Customer** | `rohit` | `2006` | Browse and Order meals |
| **Customer** | `priya` | `2006` | Browse and Order meals |
| **Customer** | `rahul` | `2006` | Browse and Order meals |
| **Customer** | `kiran` | `2006` | Browse and Order meals |
| **Admin** | `admin` | `2006` | Revenue stats, logs, and manual overrides |
