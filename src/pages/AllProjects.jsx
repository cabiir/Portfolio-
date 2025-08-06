import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/header';

const AllProjects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured online store with product catalog, cart functionality, and secure checkout process built with React and Node.js.",
      image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Node.js", "MongoDB"],
      link: "#"
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "A modern responsive portfolio showcasing creative work with smooth animations and dark/light mode toggle functionality.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
      link: "#"
    },
    {
      id: 3,
      title: "Task Management App",
      description: "A productivity application for organizing tasks with drag-and-drop interface, due date reminders, and team collaboration features.",
      image: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Firebase", "Redux"],
      link: "#"
    },
    {
      id: 4,
      title: "Health & Fitness Tracker",
      description: "Mobile-first application for tracking workouts, nutrition, and health metrics with data visualization and progress reports.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["React Native", "GraphQL", "AWS"],
      link: "#"
    },
    {
      id: 5,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media managers with real-time metrics, content scheduling, and engagement tracking.",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["Vue.js", "D3.js", "Express"],
      link: "#"
    },
    {
      id: 6,
      title: "Restaurant Booking System",
      description: "Reservation platform for restaurants with table management, waitlist functionality, and customer notifications.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tags: ["Angular", "NestJS", "PostgreSQL"],
      link: "#"
    }
  ];

  return ( <>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-red-950">
            <Header />
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              All <span className="text-red-500">Projects</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Explore my complete portfolio of web development projects and case studies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {projects.map((project) => (
              <div 
                key={project.id}
                className="bg-red-950/50 border border-red-900/50 rounded-xl overflow-hidden hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-4">
                    {project.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="inline-block bg-red-900/70 text-red-300 text-xs px-2 py-1 rounded-md mr-2 mb-2"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <Link 
                    to={project.link}
                    className="text-red-400 hover:text-red-300 font-medium transition-colors inline-flex items-center"
                  >
                    View Case Study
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

export default AllProjects;