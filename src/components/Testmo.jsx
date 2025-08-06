import { useState } from 'react';

const Testmo = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "My Mom",
      relation: "Proud Parent",
      avatar: "👩",
      quote: "I've watched Abiir grow into an incredible developer. His dedication to his craft is inspiring, and he always goes above and beyond to create beautiful, functional websites.",
      rating: 5
    },
    {
      id: 2,
      name: "Muuna",
      relation: "Best Friend",
      avatar: "👨",
      quote: "Working with Abiir on projects has been amazing. His attention to detail and problem-solving skills make him an outstanding developer and collaborator.",
      rating: 5
    },
    {
      id: 3,
      name: "Fatima",
      relation: "SchoolFriend",
      avatar: "👩",
      quote: "Abiir's websites are always so modern and responsive. He has a unique eye for design and implements the latest technologies flawlessly.",
      rating: 4
    },
    {
      id: 4,
      name: "Abiir",
      relation: "Myself",
      avatar: "👨💻",
      quote: "I'm passionate about creating web experiences that are both beautiful and functional. Every project is an opportunity to learn and push my skills further.",
      rating: 4
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-900 to-red-950 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Kind <span className="text-red-500">Words</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            What people I care about say about my work and personality.
          </p>
        </div>

        {/* Desktop Testimonials */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-red-950/50 border border-red-900/50 rounded-xl p-8 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300"
            >
              <div className="flex items-start mb-6">
                <div className="text-4xl mr-4">{testimonial.avatar}</div>
                <div>
                  <h3 className="text-xl font-bold text-white">{testimonial.name}</h3>
                  <p className="text-red-400">{testimonial.relation}</p>
                  <div className="flex mt-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 text-lg italic">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>

        {/* Mobile Testimonials Carousel */}
        <div className="md:hidden relative mb-12">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-300"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id}
                  className="w-full flex-shrink-0 bg-red-950/50 border border-red-900/50 rounded-xl p-8"
                >
                  <div className="flex items-start mb-6">
                    <div className="text-4xl mr-4">{testimonial.avatar}</div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{testimonial.name}</h3>
                      <p className="text-red-400">{testimonial.relation}</p>
                      <div className="flex mt-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Carousel Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full ${index === activeIndex ? 'bg-red-500' : 'bg-gray-600'}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center">
          <button className="inline-block px-8 py-3 border-2 border-red-500 text-white font-semibold rounded-lg hover:bg-red-500/10 transition-all duration-300">
            Share Your Experience
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testmo;