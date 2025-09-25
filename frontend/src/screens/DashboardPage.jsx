import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRightOnRectangleIcon, BuildingStorefrontIcon, PlusCircleIcon } from '@heroicons/react/24/outline';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [myRestaurants, setMyRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newRestaurant, setNewRestaurant] = useState({ title: '', description: '', address: '' });

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const allRestaurantsRes = await manifest.from('Restaurant').find({ include: ['owner'], sort: { createdAt: 'desc' } });
      setRestaurants(allRestaurantsRes.data);

      if (user.role === 'owner') {
        const myRestaurantsRes = await manifest.from('Restaurant').find({ filter: { ownerId: user.id }, sort: { createdAt: 'desc' } });
        setMyRestaurants(myRestaurantsRes.data);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setIsLoading(false);
    }
  }, [manifest, user.id, user.role]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateRestaurant = async (e) => {
    e.preventDefault();
    if (!newRestaurant.title) return;
    try {
      await manifest.from('Restaurant').create(newRestaurant);
      setNewRestaurant({ title: '', description: '', address: '' });
      loadData(); // Refresh data
    } catch (error) {
      console.error('Failed to create restaurant:', error);
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">FlavorFind Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome, {user.name}! (Role: {user.role})</p>
          </div>
          <div className="flex items-center space-x-4">
             <a href="/admin" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-indigo-500">Admin Panel</a>
            <button onClick={onLogout} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700">
              <ArrowRightOnRectangleIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>
      
      <main className="py-10">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          {user.role === 'owner' && (
            <div className="bg-white p-6 rounded-lg shadow mb-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
                <PlusCircleIcon className="h-6 w-6 mr-2 text-indigo-500" />
                Create New Restaurant
              </h2>
              <form onSubmit={handleCreateRestaurant} className="space-y-4">
                <input type="text" placeholder="Restaurant Name" value={newRestaurant.title} onChange={(e) => setNewRestaurant({...newRestaurant, title: e.target.value})} className="w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" required />
                <textarea placeholder="Description" value={newRestaurant.description} onChange={(e) => setNewRestaurant({...newRestaurant, description: e.target.value})} className="w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" />
                <input type="text" placeholder="Address" value={newRestaurant.address} onChange={(e) => setNewRestaurant({...newRestaurant, address: e.target.value})} className="w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" />
                <button type="submit" className="bg-indigo-600 text-white px-5 py-2.5 rounded-md font-semibold hover:bg-indigo-700 transition">Create Restaurant</button>
              </form>
            </div>
          )}
          
          <div className="grid grid-cols-1 gap-8">
            {user.role === 'owner' && myRestaurants.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">My Restaurants</h2>
                <RestaurantList restaurants={myRestaurants} isLoading={isLoading} />
              </div>
            )}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">All Restaurants</h2>
              <RestaurantList restaurants={restaurants} isLoading={isLoading} />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

const RestaurantList = ({ restaurants, isLoading }) => {
  if (isLoading) return <p className="text-gray-500">Loading restaurants...</p>;
  if (restaurants.length === 0) return <p className="text-gray-500">No restaurants found.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {restaurants.map(r => (
        <div key={r.id} className="bg-white rounded-lg shadow overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
          <img src={r.image?.thumbnail?.url || 'https://via.placeholder.com/400x300'} alt={r.title} className="h-48 w-full object-cover" />
          <div className="p-5">
            <h3 className="text-lg font-semibold text-gray-900 truncate">{r.title}</h3>
            <p className="text-sm text-gray-600 mt-1 truncate">{r.address}</p>
            <p className="text-xs text-gray-400 mt-2">Owner: {r.owner?.name || 'N/A'}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardPage;
