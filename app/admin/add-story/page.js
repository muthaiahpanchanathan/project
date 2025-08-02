'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Adminnavbar from '@/app/components/Adminnav';

export default function AddStory() {
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    content: '',
    author: ''
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });
      if (selectedImage) {
        formDataToSend.append('image', selectedImage);
      }

      const response = await fetch('/api/product', {
        method: 'POST',
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        router.push('/user/view-stories');
      } else {
        setError(data.message || 'Failed to add story');
      }
    } catch (err) {
      setError('An error occurred while adding the story');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-slate-100 to-emerald-50">
      <Adminnavbar />

      <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white/90 backdrop-blur-lg border border-slate-200 shadow-2xl rounded-3xl p-8">
          <h1 className="text-4xl font-extrabold text-emerald-700 mb-10 text-center"> Add a New Story</h1>

          {error && (
            <div className="bg-rose-100 text-rose-800 p-4 rounded-lg mb-6 flex items-center space-x-3 shadow-md">
              <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {[
              { label: 'Story ID', name: 'id', type: 'number', placeholder: 'Enter story ID' },
              { label: 'Title', name: 'title', type: 'text', placeholder: 'Enter story title' },
              { label: 'Author', name: 'author', type: 'text', placeholder: 'Enter author name' }
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-semibold text-slate-700 mb-1">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  placeholder={field.placeholder}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-400 focus:outline-none transition duration-200"
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Content</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Enter story content"
                required
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-400 focus:outline-none transition duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-400 transition"
              />
              {selectedImage && (
                <div className="mt-4">
                  <div className="relative w-full h-48 rounded-lg overflow-hidden shadow">
                    <img
                      src={URL.createObjectURL(selectedImage)}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-sm text-gray-500">Selected: {selectedImage.name}</p>
                </div>
              )}
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all"
              >
                <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Add Story
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
