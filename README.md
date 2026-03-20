# 📇 Customer Address Book

A full-stack customer address book web application built with **Node.js**, **React**, and **TypeScript**.

## ✨ Features

| Feature | Details |
|---|---|
| 🏢 Company & Contact Info | Company name, contact person, address, phone, email |
| 📋 GST Details | GST Number + Type (Regular / Composition / Unregistered / Consumer) |
| 🖼️ Visiting Card | Upload and preview visiting card image |
| 🗺️ Map Location | Click on OpenStreetMap to pin location, view in Google Maps |
| 🔍 Search | Real-time search across company, contact, phone, GST |
| 🏷️ Tags | Custom tags for categorization |
| ➕ Add / ✏️ Edit / 🗑️ Delete | Full CRUD operations |
| 📱 View Detail | Rich detail modal with all info |
| 📂 Sort | Sort by Recent / Company / Name |
| 🔲 Grid / List View | Toggle between grid and list layouts |

---

## 🗂️ Project Structure

```
address-book/
├── server/                   # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── index.ts          # Main server + all API routes
│   │   └── types.ts          # TypeScript interfaces
│   ├── data/
│   │   └── contacts.json     # JSON file database (auto-created)
│   ├── uploads/              # Uploaded visiting card images (auto-created)
│   ├── package.json
│   └── tsconfig.json
│
└── client/                   # React + TypeScript + Vite
    ├── src/
    │   ├── components/
    │   │   ├── ContactCard.tsx      # Card component in grid/list
    │   │   ├── ContactForm.tsx      # Add/Edit form modal
    │   │   ├── ContactDetail.tsx    # View detail modal
    │   │   └── MapPicker.tsx        # Leaflet map component
    │   ├── hooks/
    │   │   └── useContacts.ts       # Data fetching hook
    │   ├── types/
    │   │   └── index.ts             # TypeScript types
    │   ├── utils/
    │   │   └── api.ts               # Axios API calls
    │   ├── App.tsx                  # Main layout
    │   ├── main.tsx                 # Entry point
    │   └── index.css                # All styles
    ├── index.html
    ├── vite.config.ts
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm v8+

### 1. Install Dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Start the Server (Terminal 1)

```bash
cd server
npm run dev
# ✅ Server running on http://localhost:5000
```

### 3. Start the Client (Terminal 2)

```bash
cd client
npm run dev
# ✅ Client running on http://localhost:3000
```

### 4. Open in Browser

Visit **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/contacts` | Get all contacts (optional `?search=query`) |
| GET | `/api/contacts/:id` | Get single contact |
| POST | `/api/contacts` | Create contact (multipart/form-data) |
| PUT | `/api/contacts/:id` | Update contact (multipart/form-data) |
| DELETE | `/api/contacts/:id` | Delete contact |
| DELETE | `/api/contacts/:id/image` | Remove visiting card image only |

### POST/PUT Request Fields

| Field | Type | Required |
|---|---|---|
| companyName | string | ✅ |
| contactName | string | ✅ |
| address | string | ✅ |
| mobileNumber | string | ✅ |
| alternateNumber | string | ❌ |
| email | string | ❌ |
| gstNumber | string | ❌ |
| gstType | Regular \| Composition \| Unregistered \| Consumer | ❌ |
| latitude | number | ❌ |
| longitude | number | ❌ |
| tags | string (comma-separated) | ❌ |
| visitingCardImage | File (image) | ❌ |

---

## 🛠️ Tech Stack

**Backend**
- Node.js + Express
- TypeScript
- Multer (file uploads)
- UUID (unique IDs)
- JSON file as database

**Frontend**
- React 18
- TypeScript
- Vite (build tool)
- React Leaflet + Leaflet (maps)
- Lucide React (icons)
- React Hot Toast (notifications)
- Axios (HTTP client)

---

## 📸 Data Storage

- Contacts are stored in `server/data/contacts.json`
- Images are stored in `server/uploads/`
- Both directories are auto-created on first run

---

## 🔧 Environment

Default ports:
- Server: `5000`
- Client: `3000` (proxies `/api` and `/uploads` to server)

To change ports, edit:
- Server: `PORT` in `server/src/index.ts`
- Client: `port` and proxy in `client/vite.config.ts`
