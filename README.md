# DeliverySystemMicroServicesReact

Frontend for a multi-restaurant food delivery ordering system. Built with React 19, TypeScript, and Vite. Serves as the customer-facing shop and admin panel for [DeliverySystemMicroServicesApiNode](https://github.com/moraisLuismNet/DeliverySystemMicroServicesApiNode).

## Key Features

### For Customers
- Browse restaurants and their menus with category filtering
- Shopping cart with real-time stock validation
- Order placement with Stripe Checkout Sessions (deferred order creation)
- Order tracking with status updates (pending → confirmed → preparing → in-delivery → delivered)
- WhatsApp notification on order confirmation (1-minute delay)
- Responsive design for mobile and desktop

### For Administrators
- Manage restaurants, menu items, and categories
- Process orders — update status through the lifecycle
- View all active shopping carts
- Manage users (CRUD, role assignment)
- View email and WhatsApp message queues (sorted by newest)
- Link WhatsApp session via QR code scanning

## Technology Stack

- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite 6
- **Routing**: React Router v6
- **State Management**: Zustand 5
- **UI Library**: PrimeReact 10 + PrimeIcons
- **CSS Framework**: Bootstrap 5
- **Forms**: React Hook Form + Zod validation
- **Payments**: Stripe (via @stripe/stripe-js)
- **Testing**: Vitest + React Testing Library

## Project Structure

```text
DeliverySystemReact/
├── public/
├── src/
│   ├── components/
│   │   ├── cart/          # CartSync — syncs cart on auth change (skips payment pages)
│   │   ├── common/        # ProtectedRoute, AdminRoute guards
│   │   └── layout/        # Layout, Navbar, Footer
│   ├── environments/      # API URL configuration
│   ├── hooks/             # useAuth, useCart, useFetch
│   ├── interfaces/        # TypeScript interfaces (user, order, cart, message, etc.)
│   ├── pages/
│   │   ├── admin/         # Admin panel pages (orders, carts, users, messages, mails)
│   │   ├── auth/          # Login / Register
│   │   └── shop/          # Customer-facing pages (cart, orders, menu, payment)
│   ├── services/          # API service layer (auth, cart, order, sms, etc.)
│   ├── store/             # Zustand stores (authStore, cartStore)
│   └── utils/             # fetch-api.ts (JWT-aware fetch wrapper)
├── .env
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Architecture

### State Management

The app uses **Zustand** for client state with two stores:

- **authStore**: `user`, `token`, `isAuthenticated`, `isAdmin` — persisted in localStorage
- **cartStore**: `items`, `itemCount`, `totalAmount` — derived from API responses

The Navbar subscribes directly to `cartStore.itemCount` and updates reactively whenever any component calls `setItems()`.

### API Communication

All API calls go through `fetch-api.ts`, which:
1. Reads the JWT token from `authStore`
2. Attaches it as a `Bearer` token in the `Authorization` header
3. Handles 401 responses by clearing the auth store

### Vite Proxy Configuration

The dev server proxies API requests to each microservice:

| Prefix | Target |
|---|---|
| `/api/auth`, `/api/users` | `http://localhost:5005` (UsersManagement) |
| `/api/restaurants`, `/api/categories`, `/api/menuitems` | `http://localhost:5001` (Restaurants) |
| `/api/cart` | `http://localhost:5002` (Cart) |
| `/api/orders` | `http://localhost:5003` (Orders) |
| `/api/messages` | `http://localhost:5006` (Notification) |

### Payment Flow

```
User clicks Pay → redirect to Stripe → Stripe redirects to Payment microservice
  → Payment confirms → creates Order → redirects to /delivery/payment/success
  → PaymentSuccess clears cart (API) + updates Zustand store
  → Navbar shows 0 items
```

## Pages & Routes

All routes are wrapped in a shared `<Layout />` (Navbar + Footer).

### Public
| Route | Page | Description |
|---|---|---|
| `/auth/login` | Login | User login |
| `/auth/register` | Register | New user registration |
| `/delivery/restaurants` | Restaurants | Browse restaurants |
| `/delivery/restaurants/:id/menu` | MenuItems | Restaurant menu with category filter |
| `/delivery/payment/success` | PaymentSuccess | Stripe success — clears cart, shows confirmation |
| `/delivery/payment/cancel` | PaymentCancel | Stripe cancel — restores cart |

### Protected (authenticated)
| Route | Page | Description |
|---|---|---|
| `/delivery/cart` | Cart | Shopping cart with quantity controls |
| `/delivery/orders` | Orders | My orders list |
| `/delivery/orders/:id` | OrderDetail | Order details & status timeline |

### Admin (requires Admin role)
| Route | Page | Description |
|---|---|---|
| `/delivery/admin/restaurants` | AdminRestaurants | CRUD restaurants |
| `/delivery/admin/menu-items` | AdminMenuItems | CRUD menu items |
| `/delivery/admin/categories` | AdminCategories | CRUD categories |
| `/delivery/admin/orders` | AdminOrders | Manage all orders |
| `/delivery/admin/carts` | AdminCarts | View all active carts |
| `/delivery/admin/users` | AdminUsers | Manage users |
| `/delivery/admin/messages` | AdminMessages | WhatsApp queue (sorted by newest, link QR) |
| `/delivery/admin/mails` | AdminMails | Email queue (sorted by newest) |

## Services

Every service communicates with the backend via `fetchApi`, which automatically attaches the JWT Bearer token and parses JSON responses.

| Service | File | Key Methods |
|---|---|---|
| Auth | `auth.service.ts` | login, register, getSessionStatus, getSessionQr, resetSession |
| Cart | `cart.service.ts` | getCart, addItem, updateItem, removeItem, clearCart, checkout, restoreCart |
| Category | `category.service.ts` | getAll, getActive, getById, create, update, delete |
| Menu Item | `menu-item.service.ts` | getAll, getByRestaurant, getAvailableByRestaurant, getById, create, update, delete |
| Order | `order.service.ts` | getAll, getById, getByUser, updateStatus, cancel |
| Restaurant | `restaurant.service.ts` | getAll, getActive, getById, create, update, delete |
| SMS | `sms.service.ts` | getWhatsAppMessages, getEmailMessages, getSessionStatus, getQrImage, sendTestMessage |
| User | `user.service.ts` | getAll, getByEmail, create, update, delete |

## Setup & Installation

### Prerequisites

- Node.js (v18+)
- Backend microservices running ([DeliverySystemMicroServicesApiNode](https://github.com/moraisLuismNet/DeliverySystemMicroServicesApiNode))

### Installation

```bash
git clone <repository-url>
cd DeliverySystemReact
npm install
```

### Configuration

No `.env` file is needed — the Vite proxy (defined in `vite.config.ts`) forwards API calls directly to each microservice.

## Running

```bash
# Development server (hot reload on port 3000)
npm run dev

# The app starts at http://localhost:3000
```

## Testing

```bash
npm test          # Run tests with Vitest
npm run test:ui   # Launch Vitest UI
```

## Build

```bash
npm run build     # TypeScript compile + Vite production build
npm run preview   # Preview the production build locally
```

## Screenshots

| | | |
|---|---|---|
| <kbd><img src="img/01.png" width="60%" height="90%" alt="01"></kbd> | <kbd><img src="img/02.png" width="60%" height="90%" alt="02"></kbd> | <kbd><img src="img/03.png" width="90%" height="90%" alt="03"></kbd> |
| <kbd><img src="img/04.png" width="80%" height="90%" alt="04"></kbd> | <kbd><img src="img/05.png" width="60%" height="90%" alt="05"></kbd> | <kbd><img src="img/06.png" width="90%" height="90%" alt="06"></kbd> |
| <kbd><img src="img/07.png" width="90%" height="90%" alt="07"></kbd> | <kbd><img src="img/08.png" width="60%" height="90%" alt="08"></kbd> | <kbd><img src="img/09.png" width="90%" height="90%" alt="09"></kbd> |
| <kbd><img src="img/10.png" width="90%" height="90%" alt="10"></kbd> | <kbd><img src="img/11.png" width="90%" height="90%" alt="11"></kbd> | <kbd><img src="img/12.png" width="60%" height="90%" alt="12"></kbd> |
| <kbd><img src="img/13.png" width="90%" height="90%" alt="13"></kbd> | <kbd><img src="img/14.png" width="90%" height="90%" alt="14"></kbd> | <kbd><img src="img/15.png" width="60%" height="90%" alt="15"></kbd> |
| <kbd><img src="img/16.png" width="90%" height="90%" alt="16"></kbd> | <kbd><img src="img/17.png" width="90%" height="90%" alt="17"></kbd> | <kbd><img src="img/18.png" width="60%" height="90%" alt="18"></kbd> |

[DeepWiki moraisLuismNet/DeliverySystemMicroServicesReact](https://deepwiki.com/moraisLuismNet/DeliverySystemMicroServicesReact)
