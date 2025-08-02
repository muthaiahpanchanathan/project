'use client';

import StoryCard from '@/app/components/StoryCard';
import { Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import Navbar from '@/app/components/Navbar';

export default function ManageStories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStories = async () => {
    try {
      const response = await fetch('/api/product');
      const data = await response.json();

      if (response.ok) {
        setStories(data.data.stories);
        setError('');
      } else {
        setError(data.message || 'Failed to fetch stories');
      }
    } catch (err) {
      setError('An error occurred while fetching stories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

 const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this story?")) return;
  setLoading(true);
  try {
    await fetch(`/api/product/${id}`, { method: 'DELETE' });
    await fetchStories(); // <-- Reload from backend after delete
  } catch (err) {
    alert('Failed to delete story');
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-tr from-slate-100 to-emerald-50">
        <Navbar />
        <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
          <div className="animate-spin rounded-full h-14 w-14 border-4 border-emerald-500 border-t-transparent"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-tr from-slate-100 to-rose-50">
        <Navbar />
        <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="bg-white/90 backdrop-blur border border-rose-200 shadow-xl rounded-xl p-6">
            <div className="bg-rose-100 text-rose-700 p-4 rounded-lg flex items-center space-x-3">
              <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <p className="text-sm font-medium">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr from-slate-100 to-emerald-50">
      <Navbar />
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white/90 backdrop-blur-lg border border-slate-200 shadow-xl rounded-3xl p-8">
          <h1 className="text-4xl font-bold text-emerald-700 mb-10 text-center"> User Submitted Stories</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <div key={`${story.id || story._id}-${index}`} className="relative group">
                <StoryCard story={story} />
                <button
                  onClick={() => handleDelete(story.id || story._id)}
                  className="absolute top-2 right-2 z-10 bg-red-500 text-white p-2 rounded-full shadow-lg opacity-80 group-hover:opacity-100 hover:bg-red-700 transition flex items-center justify-center"
                  title="Delete"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
