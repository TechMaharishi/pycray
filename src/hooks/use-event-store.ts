import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Event, EventStore } from '../types/event';

export const useEventStore = create<EventStore>()(
  persist(
    (set, get) => ({
      events: [],
      searchQuery: '',
      
      addEvent: (eventData) => {
        const newEvent: Event = {
          ...eventData,
          id: crypto.randomUUID(),
          createdAt: new Date(),
        };
        set((state) => ({
          events: [newEvent, ...state.events].sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
          ),
        }));
      },
      
      deleteEvent: (id) => {
        set((state) => ({
          events: state.events.filter((event) => event.id !== id),
        }));
      },
      
      setSearchQuery: (query) => {
        set({ searchQuery: query });
      },
      
      filteredEvents: () => {
        const { events, searchQuery } = get();
        if (!searchQuery.trim()) return events;
        
        return events.filter((event) =>
          event.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      },
    }),
    {
      name: 'event-storage',
    }
  )
);