# Mini Event Manager

A sleek, modern event management application built with **Next.js**, **TypeScript**, and **Zustand** for state management.

## 📸 Screenshots  

### Events Page  
![Screenshot 1](/public/screenshort-1.png)  

### Add & Manage Events  
![Screenshot 2](/public/screenshort-2.png)

## ✨ Features

* 📅 Create events with names and dates
* 🔍 Real-time search through events
* 🗑️ Delete events with confirmation
* 💾 Persistent storage via `localStorage`
* 🎨 Responsive design with gradients & smooth animations
* ⚡ Powered by modern React patterns & hooks

## 🛠 Tech Stack

* **Framework**: Next.js 14+ (App Router)
* **Language**: TypeScript
* **State Management**: Zustand + persist middleware
* **Styling**: Tailwind CSS
* **Icons**: Lucide React
* **Forms**: React Hook Form
* **Package Manager**: pnpm

## 🚀 Getting Started

### Prerequisites

* Node.js `>=18.17`
* pnpm installed globally

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repo-url>
   cd mini-event-manager
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Run the development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── event-form.tsx
│   ├── event-list.tsx
│   └── search-bar.tsx
├── store/
│   └── use-event-store.ts
└── types/
    └── event.ts
```

## 📜 Available Scripts

* `pnpm dev` → Start development server
* `pnpm build` → Build for production
* `pnpm start` → Run production server
* `pnpm lint` → Run ESLint checks

## 📦 Key Dependencies

* `next` → React framework
* `react` & `react-dom` → UI library
* `zustand` → Lightweight state management
* `lucide-react` → Beautiful icons
* `react-hook-form` → Form handling
* `tailwindcss` → Utility-first styling

## 🖥 Usage

1. **Create Events** → Add events with a name & future date
2. **Search Events** → Filter events by name in real-time
3. **Manage Events** → View sorted events (past & upcoming)
4. **Delete Events** → Remove events with confirmation prompt

## 🔑 State Management

Events are stored in Zustand with persistence enabled (`localStorage`):

```ts
interface Event {
  id: string;
  name: string;
  date: string;
  createdAt: Date;
}

interface EventStore {
  events: Event[];
  searchQuery: string;
  addEvent: (data: Omit<Event, 'id' | 'createdAt'>) => void;
  deleteEvent: (id: string) => void;
  setSearchQuery: (query: string) => void;
  filteredEvents: () => Event[];
}
```

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch → `git checkout -b feature/amazing-feature`
3. Commit your changes → `git commit -m "Add amazing feature"`
4. Push to branch → `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the **MIT License**.
