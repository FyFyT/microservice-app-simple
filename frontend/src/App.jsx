import React from 'react';
import Users from './components/Users';
import Products from './components/Products';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Demo Microservices — Front</h1>
        <div className="grid grid-cols-2 gap-6">
          <Users />
          <Products />
        </div>
      </div>
    </div>
  );
}

