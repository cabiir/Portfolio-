import Img from '../assets/Nananaaa.jpeg';
import Footer from '../components/Footer';
import Header from '../components/header';

const About = () => {
  return ( <>
    
   <div className="min-h-screen bg-gradient-to-b from-gray-900 to-red-950 text-white">
    <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Profile Image */}
            <div className="lg:w-1/3 flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-red-500 shadow-lg">
                  <img 
                    src={Img}
                    alt="Cabiir" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 bg-red-600 px-4 py-2 rounded-lg shadow-md">
                  <span className="font-bold">Cabiir</span>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:w-2/3 mt-8 lg:mt-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                About <span className="text-red-500">Me</span>
              </h1>
              
              <div className="space-y-6">
                <p className="text-lg text-gray-300">
                  Hello! My name is <span className="text-red-400 font-medium">Cabiir</span>. I'm a passionate <span className="text-red-400 font-medium">Web Developer</span> and <span className="text-red-400 font-medium">Graphic Designer</span> with a keen eye for detail and aesthetics.
                </p>
                
                <p className="text-lg text-gray-300">
                  I specialize in creating modern, responsive websites that not only look stunning but also provide seamless user experiences. My design background gives me a unique perspective on development, allowing me to bridge the gap between visual appeal and technical functionality.
                </p>
                
                <p className="text-lg text-gray-300">
                  With expertise in both frontend development and graphic design, I bring a holistic approach to every project. Whether it's crafting pixel-perfect interfaces or solving complex coding challenges, I'm dedicated to delivering exceptional results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section className="py-16 px-6 bg-red-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              My <span className="text-red-500">Passions</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              When I'm not designing or coding, you can find me enjoying these activities
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Coding */}
            <div className="bg-red-950/50 border border-red-900/50 rounded-xl p-8 text-center hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300">
              <div className="flex justify-center text-4xl text-red-500 mb-4">
                {/* <FaCode /> */}
                <i class="fa-solid fa-code"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Coding</h3>
              <p className="text-gray-300">
                Exploring new technologies and building innovative solutions
              </p>
            </div>

            {/* Reading */}
            <div className="bg-red-950/50 border border-red-900/50 rounded-xl p-8 text-center hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300">
              <div className="flex justify-center text-4xl text-red-500 mb-4">
                
                <i class="fa-solid fa-book-open-reader"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Reading</h3>
              <p className="text-gray-300">
                Expanding knowledge through books on design, tech, and psychology
              </p>
            </div>

            {/* Mental Art */}
            <div className="bg-red-950/50 border border-red-900/50 rounded-xl p-8 text-center hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300">
              <div className="flex justify-center text-4xl text-red-500 mb-4">
                <i class="fa-solid fa-skull-crossbones"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Mental Art</h3>
              <p className="text-gray-300">
                Creating abstract concepts and visualizing creative ideas
              </p>
            </div>

            {/* Drawing */}
            <div className="bg-red-950/50 border border-red-900/50 rounded-xl p-8 text-center hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300">
              <div className="flex justify-center text-4xl text-red-500 mb-4">
               
                <i class="fa-solid fa-palette"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Drawing</h3>
              <p className="text-gray-300">
                Sketching characters, landscapes, and architectural designs
              </p>
            </div>

            {/* Graphic Design */}
            <div className="bg-red-950/50 border border-red-900/50 rounded-xl p-8 text-center hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300">
              <div className="flex justify-center text-4xl text-red-500 mb-4">
                <i class="fa-solid fa-laptop"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Graphic Design</h3>
              <p className="text-gray-300">
                Crafting visual identities, logos, and branding materials
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              My <span className="text-red-500">Skills</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              The technical abilities I bring to every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Development Skills */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center">

                <i class="fa-solid fa-laptop text-red-500 mr-3"></i>
                Development
              </h3>
              <div className="space-y-4">
                {[
                  { name: "HTML/CSS", level: 95 },
                  { name: "JavaScript", level: 90 },
                  { name: "React", level: 55 },
                  { name: "Tailwind CSS", level: 90 },
                  { name: "Computer", level: 50 },
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2.5">
                      <div 
                        className="bg-gradient-to-r from-red-500 to-red-600 h-2.5 rounded-full" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Skills */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center">

                <i class="fa-solid fa-palette text-red-500 mr-3 "></i>
                Design
              </h3>
              <div className="space-y-4">
                {[
                  { name: " Design", level: 90 },
                  { name: "Adobe Photoshop", level: 85 },
                  { name: "Adobe Illustrator", level: 80 },
                  { name: "Art", level: 68 },
                  { name: "Typography", level: 85 }
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2.5">
                      <div 
                        className="bg-gradient-to-r from-red-500 to-red-600 h-2.5 rounded-full" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    <Footer />
    </>
   
  );
};

export default About;