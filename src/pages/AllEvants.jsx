import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/header';

const AllEvents = () => {
  const events = [
    {
      id: 1,
      title: "Tech Conference 2023",
      date: "15 Nov 2023",
      time: "10:00 AM - 4:00 PM",
      location: "Mogadishu Tech Hub",
      description: "Annual technology conference featuring the latest trends in web development and AI innovations with keynote speakers from top tech companies.",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      status: "Upcoming"
    },
    {
      id: 2,
      title: "React Workshop",
      date: "5 Dec 2023",
      time: "2:00 PM - 6:00 PM",
      location: "Online Event",
      description: "Hands-on workshop covering advanced React patterns, performance optimization techniques, and state management solutions.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      status: "Upcoming"
    },
    {
      id: 3,
      title: "Developer Meetup",
      date: "20 Jan 2024",
      time: "6:00 PM - 9:00 PM",
      location: "Innovation Space",
      description: "Monthly gathering for developers to network, share project experiences, and discuss emerging technologies in the industry.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      status: "Upcoming"
    },
    {
      id: 4,
      title: "Web Accessibility Seminar",
      date: "10 Oct 2023",
      time: "9:00 AM - 12:00 PM",
      location: "Digital Inclusion Center",
      description: "Learn how to create accessible web applications that work for everyone, including people with disabilities.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      status: "Past"
    },
    {
      id: 5,
      title: "Startup Pitch Night",
      date: "28 Sep 2023",
      time: "5:30 PM - 8:30 PM",
      location: "Entrepreneur Hub",
      description: "Local tech startups present their ideas to investors and receive feedback from industry experts.",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      status: "Past"
    },
    {
      id: 6,
      title: "UX/UI Design Workshop",
      date: "15 Aug 2023",
      time: "1:00 PM - 5:00 PM",
      location: "Design Studio",
      description: "Interactive workshop on user experience principles and interface design best practices for developers.",
      image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      status: "Past"
    }
  ];

  return ( <>
  
  <div className="min-h-screen bg-gradient-to-b from-gray-900 to-red-950">
      <Header />
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              All <span className="text-red-500">Events</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Browse through all upcoming and past events I've participated in or organized.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-red-950/50 rounded-lg p-1 border border-red-900/50">
              <button className="px-4 py-2 text-sm font-medium rounded-md text-white bg-red-600">
                All Events
              </button>
              <button className="px-4 py-2 text-sm font-medium rounded-md text-gray-300 hover:text-white">
                Upcoming
              </button>
              <button className="px-4 py-2 text-sm font-medium rounded-md text-gray-300 hover:text-white">
                Past
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {events.map((event) => (
              <div 
                key={event.id}
                className={`bg-red-950/50 border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group ${
                  event.status === 'Past' ? 'border-gray-700/50 hover:shadow-gray-500/10' : 'border-red-900/50 hover:shadow-red-500/20'
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className={`inline-block text-xs px-3 py-1 rounded-full ${
                      event.status === 'Upcoming' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 p-4">
                    <span className={`inline-block text-sm px-3 py-1 rounded-md ${
                      event.status === 'Upcoming' 
                        ? 'bg-red-900/70 text-white' 
                        : 'bg-gray-800/70 text-gray-300'
                    }`}>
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
                    className={`inline-flex items-center px-4 py-2 rounded-md transition-colors duration-300 ${
                      event.status === 'Upcoming' 
                        ? 'bg-red-600 hover:bg-red-700 text-white' 
                        : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    }`}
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
              to="/"
              className="inline-flex items-center px-6 py-3 border border-red-500 text-white rounded-lg hover:bg-red-500/10 transition-colors duration-300"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
    <Footer />
    </>
    
  );
};

export default AllEvents;