'use client';
import { useEventStore } from '@/hooks/use-event-store';
import { Calendar, Trash2, Search, Sparkles, Clock, Star } from 'lucide-react';

export function EventList() {
  const { deleteEvent, searchQuery, setSearchQuery, filteredEvents } = useEventStore();
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntil = (dateString: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const eventDate = new Date(dateString);
    eventDate.setHours(0, 0, 0, 0);
    
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Past event';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return `In ${diffDays} days`;
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteEvent(id);
    }
  };

  const displayedEvents = filteredEvents();

  if (displayedEvents.length === 0) {
    return (
      <div className="backdrop-blur-lg bg-white/80 border border-white/20 rounded-3xl shadow-2xl shadow-purple-500/10 p-12 transition-all duration-500 hover:shadow-3xl hover:shadow-purple-500/20">
        <div className="text-center">
          {searchQuery ? (
            <div className="space-y-3">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                No events found
              </h3>
              <p className="text-gray-500 max-w-md mx-auto">
                No events match your search for <span className="font-semibold text-purple-600">&ldquo;{searchQuery}&rdquo;</span>
              </p>
              <button 
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                No events yet
              </h3>
              <p className="text-gray-500 max-w-md mx-auto">
                Create your first event and start planning something amazing
              </p>
              <div className="inline-flex items-center text-sm text-purple-600 font-medium">
                <Sparkles className="w-4 h-4 mr-2" />
                Ready when you are
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="backdrop-blur-lg bg-white/80 border border-white/20 rounded-3xl shadow-2xl shadow-blue-500/10 overflow-hidden transition-all duration-500 hover:shadow-3xl hover:shadow-blue-500/20">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b border-white/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/25">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Your Events
              </h3>
              <p className="text-sm text-gray-500">
                {displayedEvents.length} {displayedEvents.length === 1 ? 'event' : 'events'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-500 animate-pulse" />
            <span className="text-sm text-gray-600 font-medium">
              {displayedEvents.filter(e => getDaysUntil(e.date) !== 'Past event').length} upcoming
            </span>
          </div>
        </div>
        
        {searchQuery && (
          <div className="inline-flex items-center px-3 py-1 bg-white/50 rounded-full text-sm text-gray-600 backdrop-blur-sm border border-white/20">
            <Search className="w-4 h-4 mr-2 text-purple-500" />
            Results for &ldquo;{searchQuery}&rdquo;
          </div>
        )}
      </div>
      
      <div className="p-2">
        {displayedEvents.map((event, index) => {
          const daysUntil = getDaysUntil(event.date);
          const isPastEvent = daysUntil === 'Past event';
          const isUpcoming = daysUntil === 'Today' || daysUntil === 'Tomorrow';
          
          return (
            <div
              key={event.id}
              className={`group relative m-2 p-4 rounded-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-xl ${
                isPastEvent 
                  ? 'bg-gray-50/50 hover:bg-gray-100/70' 
                  : 'bg-gradient-to-r from-white/70 to-blue-50/30 hover:from-white/90 hover:to-blue-50/60'
              } border border-white/30 backdrop-blur-sm animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative flex items-center justify-between">
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                      isPastEvent 
                        ? 'bg-gray-200' 
                        : isUpcoming 
                          ? 'bg-gradient-to-r from-green-400 to-emerald-500 shadow-lg shadow-green-500/25' 
                          : 'bg-gradient-to-r from-blue-400 to-indigo-500 shadow-lg shadow-blue-500/25'
                    }`}>
                      <Calendar className={`w-6 h-6 ${isPastEvent ? 'text-gray-500' : 'text-white'}`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-semibold text-lg mb-1 truncate transition-colors ${
                        isPastEvent ? 'text-gray-500' : 'text-gray-900 group-hover:text-blue-700'
                      }`}>
                        {event.name}
                      </h4>
                      
                      <div className="flex items-center space-x-4 text-sm">
                        <div className={`flex items-center space-x-1 ${isPastEvent ? 'text-gray-400' : 'text-gray-600'}`}>
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(event.date)}</span>
                        </div>
                        
                        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                          isPastEvent 
                            ? 'bg-gray-200 text-gray-600' 
                            : isUpcoming 
                              ? 'bg-green-100 text-green-700 animate-pulse' 
                              : 'bg-blue-100 text-blue-700'
                        }`}>
                          <Clock className="w-3 h-3" />
                          <span>{daysUntil}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleDelete(event.id, event.name)}
                    className="group/btn relative p-3 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-red-500/20"
                    aria-label={`Delete ${event.name}`}
                  >
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-500/10 to-pink-500/10 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                    <Trash2 className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover/btn:rotate-12" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="bg-gradient-to-r from-gray-50/50 to-blue-50/30 p-4 border-t border-white/20">
        <div className="flex items-center justify-center text-xs text-gray-500">
          <div className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
          Manage your events with ease
        </div>
      </div>
    </div>
  );
}