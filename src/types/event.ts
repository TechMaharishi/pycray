export interface Event {
  id: string;
  name: string;
  date: string;
  createdAt: Date;
}

export interface EventStore {
  events: Event[];
  searchQuery: string;
  addEvent: (event: Omit<Event, 'id' | 'createdAt'>) => void;
  deleteEvent: (id: string) => void;
  setSearchQuery: (query: string) => void;
  filteredEvents: () => Event[];
}