import React from 'react';

const Home = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto py-12 px-4">
        <div className="bg-white p-8 rounded-lg shadow-xl text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Connect. Volunteer. Impact.
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover meaningful volunteering opportunities and local events in your community.
          </p>
          <div className="mb-8">
            <img 
              src="https://images.unsplash.com/photo-1543269823-d8ac0311f939"
              alt="Community volunteering"
              className="rounded-lg shadow-lg mx-auto"
            />
          </div>
          <a
            href="/events"
            className="inline-block bg-blue-600 text-white text-lg font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-700 transition duration-300"
          >
            Explore Events Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;