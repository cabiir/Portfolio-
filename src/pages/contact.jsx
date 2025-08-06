import { useState } from "react"
import Header from "../components/header"
import { useEffect } from "react"
import Footer from "../components/Footer"
function Contact (){
    
     
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Animation state
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    setAnimate(true);
    
    // Clean up animation when component unmounts
    return () => setAnimate(false);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
          setFormData({
            email: '',
            password: '',
            confirmPassword: ''
          });
        }, 3000);
      }, 1500);
    }
  };

  // Floating animation effect
  const floatingStyle = animate ? 
    'transform translate-y-0 opacity-100' : 
    'transform translate-y-10 opacity-0';
return (
  <>
    <div>
      <Header />
        <div className="min-h-screen flex items-center justify-center p-4 bg-red-900 bg-center bg-no-repeat" >
        <div className={`relative max-w-md w-full transition-all duration-1000 ease-in-out ${floatingStyle}`}>
          {/* Animated background elements */}
          <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-red-500 opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-red-950 opacity-20 animate-pulse animation-delay-500"></div>
          
          <div className="backdrop-blur-sm bg-white/30 p-8 rounded-2xl shadow-2xl border border-white/20 relative overflow-hidden">
            {/* Floating particles animation */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(10)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute rounded-full bg-white/30"
                  style={{
                    width: `${Math.random() * 10 + 5}px`,
                    height: `${Math.random() * 10 + 5}px`,
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animation: `float ${Math.random() * 10 + 10}s linear infinite`,
                    animationDelay: `${Math.random() * 5}s`
                  }}
                ></div>
              ))}
            </div>
            
            <h2 className="text-3xl font-bold text-center text-white mb-8 relative z-10">
              Contact Us
              <span className="block w-16 h-1 bg-gradient-to-r from-red-600 to-red-950 mx-auto mt-2 rounded-full"></span>
            </h2>
            
            {submitSuccess ? (
              <div className="text-center py-8 relative z-10">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">Success!</h3>
                <p className="text-white/80">Your message has been sent successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="space-y-1">
                  <label htmlFor="email" className="block text-sm font-medium text-white/80">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border ${errors.email ? 'border-red-400' : 'border-white/30'} focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all`}
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-red-400 text-sm mt-1 animate-shake">{errors.email}</p>}
                </div>
                
                <div className="space-y-1">
                  <label htmlFor="password" className="block text-sm font-medium text-white/80">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border ${errors.password ? 'border-red-400' : 'border-white/30'} focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all`}
                    placeholder="••••••••"
                  />
                  {errors.password && <p className="text-red-400 text-sm mt-1 animate-shake">{errors.password}</p>}
                </div>
                
                <div className="space-y-1">
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-white/80">Confirm Password</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border ${errors.confirmPassword ? 'border-red-400' : 'border-white/30'} focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all`}
                    placeholder="••••••••"
                  />
                  {errors.confirmPassword && <p className="text-red-400 text-sm mt-1 animate-shake">{errors.confirmPassword}</p>}
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 px-4 bg-gradient-to-r from-red-500 to-red-950 hover:from-red-500 hover:to-red-950 text-white font-semibold rounded-lg shadow-md transform transition-all duration-300 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105'} focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50 relative overflow-hidden`}
                >
                  {isSubmitting ? (
                    <>
                      <span className="absolute inset-0 flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </span>
                      <span className="invisible">Submit</span>
                    </>
                  ) : (
                    'Submit'
                  )}
                  <span className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity"></span>
                </button>
              </form>
            )}
          </div>
        </div>
        {/* mobile */}
        <div>
        </div>
      </div>
      {/* Add custom animations to Tailwind */}
      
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
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .animate-shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
        
        .animation-delay-500 {
          animation-delay: 0.5s;
        }
      `}</style>

    </div>
    <Footer />
  </>
);
}
export default Contact