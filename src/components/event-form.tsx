'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Plus } from 'lucide-react';
import { useEventStore } from '@/hooks/use-event-store';


interface EventFormData {
  name: string;
  date: string;
}

export function EventForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addEvent = useEventStore((state) => state.addEvent);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EventFormData>();

  const onSubmit = async (data: EventFormData) => {
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    addEvent({
      name: data.name.trim(),
      date: data.date,
    });
    
    reset();
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="backdrop-blur-lg bg-white/80 border border-white/20 rounded-3xl shadow-2xl shadow-blue-500/10 p-8 transition-all duration-500 hover:shadow-3xl hover:shadow-blue-500/20 hover:scale-105">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2">
              Create New Event
            </h2>
            <p className="text-gray-500 text-sm">Plan something amazing</p>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="group">
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-blue-600">
                Event Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  {...register('name', {
                    required: 'Event name is required',
                    minLength: {
                      value: 2,
                      message: 'Event name must be at least 2 characters',
                    },
                    maxLength: {
                      value: 100,
                      message: 'Event name must be less than 100 characters',
                    },
                  })}
                  className={`w-full px-4 py-4 bg-white/50 backdrop-blur-sm border-2 rounded-2xl focus:outline-none focus:ring-4 transition-all duration-300 placeholder:text-gray-400 ${
                    errors.name 
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' 
                      : 'border-gray-200 hover:border-gray-300 focus:border-blue-500 focus:ring-blue-500/20'
                  }`}
                  placeholder="Enter your event name"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 opacity-0 transition-opacity duration-300 pointer-events-none group-focus-within:opacity-100"></div>
              </div>
              {errors.name && (
                <div className="flex items-center mt-2 text-red-500 text-sm animate-fade-in">
                  <div className="w-1 h-1 bg-red-500 rounded-full mr-2"></div>
                  {errors.name.message}
                </div>
              )}
            </div>

            <div className="group">
              <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2 transition-colors group-focus-within:text-blue-600">
                Event Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  id="date"
                  {...register('date', {
                    required: 'Event date is required',
                    validate: (value) => {
                      const selectedDate = new Date(value);
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      
                      if (selectedDate < today) {
                        return 'Event date cannot be in the past';
                      }
                      return true;
                    },
                  })}
                  className={`w-full px-4 py-4 bg-white/50 backdrop-blur-sm border-2 rounded-2xl focus:outline-none focus:ring-4 transition-all duration-300 ${
                    errors.date 
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' 
                      : 'border-gray-200 hover:border-gray-300 focus:border-blue-500 focus:ring-blue-500/20'
                  }`}
                  min={new Date().toISOString().split('T')[0]}
                />
                <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 opacity-0 transition-opacity duration-300 pointer-events-none group-focus-within:opacity-100"></div>
              </div>
              {errors.date && (
                <div className="flex items-center mt-2 text-red-500 text-sm animate-fade-in">
                  <div className="w-1 h-1 bg-red-500 rounded-full mr-2"></div>
                  {errors.date.message}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`group relative w-full py-4 px-6 rounded-2xl font-semibold text-white overflow-hidden transition-all duration-500 transform ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed scale-95'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 active:scale-95'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative flex items-center justify-center">
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                    <span>Creating Event...</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-90" />
                    <span>Create Event</span>
                  </>
                )}
              </div>
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-200/50">
            <div className="flex items-center justify-center text-xs text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
              Ready to create something amazing
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}