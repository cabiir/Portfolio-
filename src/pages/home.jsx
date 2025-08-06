import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Img from '../assets/Nananaaa.jpeg'
import Header from '../components/header';
import Projects from '../components/Projects';
import Footer from '../components/Footer';
import Events from '../components/Evants';
import Testmo from '../components/Testmo';
const Home = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    return () => setAnimate(false);
  }, []);

  return ( <>

   <div className="min-h-screen bg-gradient-to-b from-red-950 to-gray-900 text-white overflow-hidden">
      <Header />
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-red-500/10"
            style={{
              width: `${Math.random() * 20 + 10}px`,
              height: `${Math.random() * 20 + 10}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 15 + 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>

      <div className={`container mx-auto px-6 py-24 md:py-32 transition-all duration-1000 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left content */}
          <div className="lg:w-1/2 space-y-8 relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Crafting <span className="text-red-500">Digital</span> Experiences That Inspire
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
              I'm Abiir, a passionate developer creating modern web solutions with cutting-edge technologies. Let's build something amazing together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 text-center"
              >
                Get Started
              </Link>
              
              <Link 
                to="/about" 
                className="px-8 py-4 border-2 border-red-500 text-white font-semibold rounded-lg hover:bg-red-500/10 transition-all duration-300 text-center"
              >
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-8">
              <div className="bg-red-900/30 p-4 rounded-lg border border-red-900/50">
                <h3 className="text-3xl font-bold text-red-400">4</h3>
                <p className="text-gray-300">Months Experience</p>
              </div>
              <div className="bg-red-900/30 p-4 rounded-lg border border-red-900/50">
                <h3 className="text-3xl font-bold text-red-400">13</h3>
                <p className="text-gray-300">Projects Completed</p>
              </div>
              <div className="bg-red-900/30 p-4 rounded-lg border border-red-900/50">
                <h3 className="text-3xl font-bold text-red-400">1%</h3>
                <p className="text-gray-300">Client Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right content - illustration */}
          <div className="lg:w-1/2 relative">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
              <div className="absolute top-20 -right-10 w-64 h-64 bg-red-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
              
              <div className="relative bg-red-950/50 border-2 border-red-900/50 rounded-2xl p-2 backdrop-blur-sm">
                <img 
                  src={Img} 
                  alt="Web Development" 
                  className="w-full h-auto rounded-xl object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-red-950/90 to-transparent p-6 rounded-b-xl">
                  <h3 className="text-xl font-bold">Modern Web Designer</h3>
                  <p className="text-red-300">Html, css ,Tailwind, React</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: translateY(-100px) translateX(20px) rotate(180deg);
            opacity: 0.5;
          }
          100% {
            transform: translateY(0) translateX(0) rotate(360deg);
            opacity: 1;
          }
        }
        
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
    <Projects />
    <Events />
    <Testmo />
    <Footer />
  </>
   
  );
};

export default Home;