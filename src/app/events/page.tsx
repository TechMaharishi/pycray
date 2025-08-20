import { EventForm } from '../../components/event-form';
import { EventList } from '../../components/event-list';
import { SearchBar } from '../../components/search-bar';

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mini Event Manager
          </h1>
          <p className="text-gray-600">
            Organize and manage your upcoming events
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <EventForm />
          </div>
          <div className="lg:col-span-2">
            <SearchBar />
            <EventList />
          </div>
        </div>
      </div>
    </div>
  );
}