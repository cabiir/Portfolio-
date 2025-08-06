import { Link } from 'react-router-dom';

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Tech Conference 2023",
      date: "15 Nov 2023",
      time: "10:00 AM - 4:00 PM",
      location: "Mogadishu Tech Hub",
      description: "Annual technology conference featuring the latest trends in web development and AI innovations.",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "React Workshop",
      date: "5 Dec 2023",
      time: "2:00 PM - 6:00 PM",
      location: "Online Event",
      description: "Hands-on workshop covering advanced React patterns and performance optimization techniques.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Developer Meetup",
      date: "20 Jan 2024",
      time: "6:00 PM - 9:00 PM",
      location: "Innovation Space",
      description: "Monthly gathering for developers to network and share project experiences.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-red-950 to-gray-900 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Upcoming <span className="text-red-500">Events</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Join me at these upcoming events and workshops in the tech community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {events.map((event) => (
            <div 
              key={event.id}
              className="bg-red-950/50 border border-red-900/50 rounded-xl overflow-hidden hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                  <span className="inline-block bg-red-900/70 text-white text-sm px-3 py-1 rounded-md">
                    {event.date}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white">{event.title}</h3>
                <div className="flex items-center text-gray-300 mb-2">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  {event.time}
                </div>
                <div className="flex items-center text-gray-300 mb-4">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  {event.location}
                </div>
                <p className="text-gray-300 mb-4">{event.description}</p>
                <Link 
                  to="/View" 
                  className="inline-flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors duration-300"
                >
                  View Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/View"
            className="inline-block px-8 py-3 border-2 border-red-500 text-white font-semibold rounded-lg hover:bg-red-500/10 transition-all duration-300"
          >
            View All Events
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Events;