'use client';
import { useEventStore } from '@/hooks/use-event-store';
import { Search, X, Filter, Sparkles } from 'lucide-react';

import { useState } from 'react';

export function SearchBar() {
  const { searchQuery, setSearchQuery } = useEventStore();
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => setSearchQuery('');

  return (
    <div className="relative mb-8">
      <div className="backdrop-blur-lg bg-white/60 border border-white/30 rounded-3xl shadow-2xl shadow-indigo-500/10 p-6 transition-all duration-500 hover:shadow-3xl hover:shadow-indigo-500/20 hover:bg-white/80">
        <div className="flex items-center space-x-4 mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg shadow-indigo-500/25 transition-transform duration-300 hover:rotate-6">
            <Search className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Find Events
            </h3>
            <p className="text-sm text-gray-500">Search through your events</p>
          </div>
        </div>

        <div className="relative group">
          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r transition-all duration-500 ${
            isFocused 
              ? 'from-indigo-500/20 to-purple-500/20 blur-xl scale-105' 
              : 'from-indigo-500/10 to-purple-500/10 blur-sm'
          }`}></div>
          
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-300">
              <Search className={`w-5 h-5 transition-colors duration-300 ${
                isFocused ? 'text-indigo-600' : 'text-gray-400'
              }`} />
            </div>
            
            <input
              type="text"
              id="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Search events by name..."
              className="w-full pl-12 pr-16 py-4 bg-white/70 backdrop-blur-sm border-2 border-white/30 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 placeholder:text-gray-400 text-gray-700 font-medium hover:bg-white/80 hover:border-gray-300"
            />
            
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
              {searchQuery && (
                <button
                  onClick={handleClear}
                  className="group/clear p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100/50 transition-all duration-300 hover:scale-110"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4 transition-transform duration-300 group-hover/clear:rotate-90" />
                </button>
              )}
              
              <button
                className="group/filter p-2 rounded-xl text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-300 hover:scale-110"
                aria-label="Filter options"
              >
                <Filter className="w-4 h-4 transition-transform duration-300 group-hover/filter:rotate-12" />
              </button>
            </div>
          </div>
        </div>

        {searchQuery && (
          <div className="mt-4 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span className="text-sm font-medium text-indigo-700">
                  Searching for &quot;{searchQuery}&quot;
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-1 h-1 bg-indigo-400 rounded-full animate-pulse"></div>
                <div className="w-1 h-1 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: '200ms' }}></div>
                <div className="w-1 h-1 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: '400ms' }}></div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full animate-pulse"></div>
            <span>Real-time search</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <div className="w-1 h-1 bg-green-400 rounded-full"></div>
              <span>Active</span>
            </div>
            
          </div>
        </div>
      </div>

      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-500/5 to-purple-500/5 transition-opacity duration-500 pointer-events-none ${
        isFocused ? 'opacity-100' : 'opacity-0'
      }`}></div>
    </div>
  );
}