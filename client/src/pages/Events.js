import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/events');
        setEvents(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err.message);
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading) {
    return <div className="text-center text-gray-500">Loading events...</div>;
  }

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-center text-gray-800">
          Explore Volunteering Opportunities
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.length > 0 ? (
            events.map((event) => (
              <div
                key={event._id}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-2xl font-bold mb-2 text-gray-900">
                  {event.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Organized by: {event.organizer.name}
                </p>
                <p className="text-gray-700 mb-4">
                  {event.description.substring(0, 100)}...
                </p>
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    {event.type}
                  </span>
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <button className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
                  Register
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center text-gray-500">
              No events available at the moment.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;