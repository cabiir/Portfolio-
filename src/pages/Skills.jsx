import Footer from "../components/Footer";
import Header from "../components/header";


const Skills = () => {
  // Technical Skills
  const technicalSkills = [
    { name: "Web Development", level: 90, icon:  <i class="fa-solid fa-code text-red-500 text-2xl"></i> },
    { name: "React", level: 85, icon: <i class="fa-solid fa-code text-red-500 text-2xl"></i> },
    { name: "JavaScript", level: 88, icon: <i class="fa-solid fa-code text-red-500 text-2xl"></i> },
    { name: "HTML/CSS", level: 95, icon: <i class="fa-solid fa-code text-red-500 text-2xl"></i>},
    { name: " Design", level: 85, icon: <i class="fa-solid fa-laptop text-red-500 text-2xl"></i> }
  ];

  // Creative Skills & Hobbies
  const creativeSkills = [
    { name: "Cooking", level: 80, icon:  <i class="fa-solid fa-utensils text-red-500 text-2xl"></i> },
    { name: "Drawing", level: 75, icon: <i class="fa-solid fa-palette text-red-500 text-2xl"></i> },
    { name: "Mental Art", level: 85, icon:  <i class="fa-solid fa-skull-crossbones text-red-500 text-2xl"></i> },
    { name: "Psychology", level: 70, icon:<i class="fa-solid fa-brain text-red-500 text-2xl"></i> },
    { name: "Graphic Design", level: 82, icon: <i class="fa-solid fa-palette text-red-500 text-2xl"></i>  }
  ];

  return ( <>
   <div className="min-h-screen bg-gradient-to-b from-gray-900 to-red-950 text-white  ">
     <Header />
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-red-500">Skills</span> & <span className="text-red-500">Hobbies</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            A showcase of my technical abilities and creative passions
          </p>
        </div>

        {/* Technical Skills Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 flex items-center justify-center md:justify-start">
             <i class="fa-solid fa-code text-red-500 mr-3 text-3xl "></i>
            <span>Technical <span className="text-red-500">Skills</span></span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technicalSkills.map((skill, index) => (
              <div 
                key={index}
                className="bg-red-950/50 border border-red-900/50 rounded-xl p-6 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  {skill.icon}
                  <h3 className="text-xl font-bold ml-3">{skill.name}</h3>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2.5 mb-2">
                  <div 
                    className="bg-gradient-to-r from-red-500 to-red-600 h-2.5 rounded-full" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-300">
                  <span>Beginner</span>
                  <span>Expert</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Creative Skills & Hobbies Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 flex items-center justify-center md:justify-start">
<i class="fa-solid fa-palette text-red-500 mr-3 text-3xl"></i>
            <span>Creative <span className="text-red-500">Hobbies</span></span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {creativeSkills.map((skill, index) => (
              <div 
                key={index}
                className="bg-red-950/50 border border-red-900/50 rounded-xl p-6 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  {skill.icon}
                  <h3 className="text-xl font-bold ml-3">{skill.name}</h3>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2.5 mb-2">
                  <div 
                    className="bg-gradient-to-r from-red-500 to-red-600 h-2.5 rounded-full" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-300">
                  <span>Novice</span>
                  <span>Master</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Passion Statement */}
        <div className="mt-20 bg-red-950/30 border border-red-900/50 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4 text-red-400">
            "Creativity is intelligence having fun"
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Whether I'm coding a new project, creating art, or experimenting in the kitchen, 
            I believe every skill is an opportunity for growth and self-expression.
          </p>
        </div>
      </div>
    </div>
    <Footer />
    
    </>
   
  );
};

export default Skills;