import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import assets from '../assets/pcl_mart.svg';
import config from '../pages/config';
import {
  User,
  Mail,
  Lock,
  EyeOff,
  Eye,
  ArrowRight,
  Phone,
  Shield,
  Sparkles,
  CheckCircle,
  XCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';

const Register = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    mobileNo: ""
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  });
  const navigate = useNavigate();
  const location = useLocation();

  // Check password strength
  useEffect(() => {
    const password = formData.password;
    setPasswordStrength({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*]/.test(password)
    });
  }, [formData.password]);

  const validateFullName = (name) => {
    if (!name) return "Full name is required";
    if (name.length < 2) return "Full name must be at least 2 characters";
    if (name.length > 50) return "Full name must not exceed 50 characters";
    if (!/^[a-zA-Z\s]+$/.test(name)) return "Full name can only contain letters and spaces";
    return "";
  };

  const validateEmail = (email) => {
    if (!email) return "Email is required";
    email = email.trim();
    if (email.length < 10 || email.length > 320)
      return "Email must be between 5 and 320 characters";
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!emailRegex.test(email))
      return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])/.test(password))
      return "Password must include uppercase, lowercase, number, and special character";
    return "";
  };

  const validatePhone = (phone) => {
    if (!phone) return "Phone number is required";
    if (phone.length < 10) return "Please enter a valid phone number";
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (error) setError('');
    
    switch (name) {
      case 'fullname':
        setErrors(prev => ({ ...prev, fullname: validateFullName(value) }));
        break;
      case 'email':
        setErrors(prev => ({ ...prev, email: validateEmail(value) }));
        break;
      case 'password':
        setErrors(prev => ({ ...prev, password: validatePassword(value) }));
        break;
      case 'mobileNo':
        setErrors(prev => ({ ...prev, mobileNo: validatePhone(value) }));
        break;
    }
  };

  const validateForm = () => {
    const newErrors = {
      fullname: validateFullName(formData.fullname),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      mobileNo: validatePhone(formData.mobileNo)
    };

    setErrors(newErrors);

    return !(newErrors.fullname || newErrors.email || newErrors.password || newErrors.mobileNo);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${config.apiUrl}/user_register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (response.ok) {
        navigate('/login', { 
          state: { 
            message: 'Registration successful! Please sign in to continue.' 
          } 
        });
      } else {
        setError(data.message || "Registration failed. Try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const PasswordRequirement = ({ met, text }) => (
    <div className={`flex items-center space-x-2 transition-all duration-300 ${
      met ? 'text-green-600' : 'text-gray-400'
    }`}>
      {met ? (
        <CheckCircle className="w-4 h-4" />
      ) : (
        <XCircle className="w-4 h-4" />
      )}
      <span className="text-sm">{text}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Navbar />
      
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-200/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative w-full max-w-lg z-10">
          {/* Floating Card */}
          <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
            {/* Gradient Top Bar */}
            <div className="h-2 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500"></div>
            
            {/* Decorative Elements */}
            <div className="absolute top-4 right-4">
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
            </div>

            <div className="p-8 space-y-6">
              {/* Header Section */}
              <div className="text-center space-y-4">
                <div className="flex justify-center mb-2">
                  <div className="relative">
                    <img
                      src={assets}
                      alt="PCL Mart Logo"
                      className="h-12 w-auto object-contain drop-shadow-lg"
                    />
                    <div className="absolute -top-1 -right-1">
                      <Sparkles className="w-4 h-4 text-yellow-500 animate-ping" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Join PCL Mart
                  </h1>
                  <p className="text-gray-600 font-medium">
                    Start your journey for business growth!
                  </p>
                </div>
              </div>

              {/* Features Icons */}
              <div className="flex justify-center space-x-6 py-4">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <User className="w-4 h-4 text-green-500" />
                  <span>Secure</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Phone className="w-4 h-4 text-blue-500" />
                  <span>Verified</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Shield className="w-4 h-4 text-purple-500" />
                  <span>Safe</span>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50/80 border-l-4 border-red-500 text-red-700 p-4 rounded-xl backdrop-blur-sm animate-shake">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <p className="font-medium">{error}</p>
                  </div>
                </div>
              )}

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>Full Name</span>
                  </label>
                  <div className="relative group">
                    <input
                      type="text"
                      name="fullname"
                      placeholder="Enter your full name"
                      value={formData.fullname}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-4 bg-white/50 border border-gray-200/50 rounded-2xl 
                               focus:outline-none focus:ring-4 focus:ring-blue-500/20 
                               transition-all duration-300 backdrop-blur-sm
                               group-hover:border-blue-300 group-hover:bg-white/70
                               placeholder-gray-400"
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <User className="text-gray-400 group-hover:text-blue-500 transition-colors" size={20} />
                    </div>
                  </div>
                  {errors.fullname && (
                    <p className="text-red-500 text-sm mt-1 flex items-center space-x-1">
                      <span>•</span>
                      <span>{errors.fullname}</span>
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>Email Address</span>
                  </label>
                  <div className="relative group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-4 bg-white/50 border border-gray-200/50 rounded-2xl 
                               focus:outline-none focus:ring-4 focus:ring-blue-500/20 
                               transition-all duration-300 backdrop-blur-sm
                               group-hover:border-blue-300 group-hover:bg-white/70
                               placeholder-gray-400"
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <Mail className="text-gray-400 group-hover:text-blue-500 transition-colors" size={20} />
                    </div>
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center space-x-1">
                      <span>•</span>
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                    <Lock className="w-4 h-4" />
                    <span>Password</span>
                  </label>
                  <div className="relative group">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-12 pr-12 py-4 bg-white/50 border border-gray-200/50 rounded-2xl 
                               focus:outline-none focus:ring-4 focus:ring-blue-500/20 
                               transition-all duration-300 backdrop-blur-sm
                               group-hover:border-blue-300 group-hover:bg-white/70
                               placeholder-gray-400"
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <Lock className="text-gray-400 group-hover:text-blue-500 transition-colors" size={20} />
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 
                               text-gray-400 hover:text-blue-600 transition-all duration-300
                               p-1 rounded-lg hover:bg-blue-50"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  
                  {/* Password Strength Indicator */}
                  {formData.password && (
                    <div className="space-y-2 p-3 bg-gray-50/50 rounded-xl backdrop-blur-sm">
                      <PasswordRequirement 
                        met={passwordStrength.length} 
                        text="At least 8 characters" 
                      />
                      <PasswordRequirement 
                        met={passwordStrength.uppercase} 
                        text="One uppercase letter" 
                      />
                      <PasswordRequirement 
                        met={passwordStrength.lowercase} 
                        text="One lowercase letter" 
                      />
                      <PasswordRequirement 
                        met={passwordStrength.number} 
                        text="One number" 
                      />
                      <PasswordRequirement 
                        met={passwordStrength.special} 
                        text="One special character" 
                      />
                    </div>
                  )}
                  
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1 flex items-center space-x-1">
                      <span>•</span>
                      <span>{errors.password}</span>
                    </p>
                  )}
                </div>

                {/* Phone Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>Phone Number</span>
                  </label>
                  <div className="relative group">
                    <div className="pl-12">
                      <PhoneInput
                        country={"in"}
                        enableSearch={true}
                        value={formData.mobileNo}
                        onChange={(phone) => {
                          setFormData((prev) => ({
                            ...prev,
                            mobileNo: phone
                          }));
                          setErrors(prev => ({ ...prev, mobileNo: validatePhone(phone) }));
                        }}
                        inputClass="w-full py-4 border border-gray-200/50 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 backdrop-blur-sm group-hover:border-blue-300 group-hover:bg-white/70"
                        containerClass="phone-input-container"
                        dropdownClass="rounded-2xl shadow-xl border border-gray-200"
                        buttonClass="border-gray-200/50 group-hover:border-blue-300"
                      />
                    </div>
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                      <Phone className="text-gray-400 group-hover:text-blue-500 transition-colors" size={20} />
                    </div>
                  </div>
                  {errors.mobileNo && (
                    <p className="text-red-500 text-sm mt-1 flex items-center space-x-1">
                      <span>•</span>
                      <span>{errors.mobileNo}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-4 rounded-2xl 
                           hover:from-green-600 hover:to-blue-700 
                           transition-all duration-500 
                           transform hover:scale-[1.02] active:scale-95
                           flex items-center justify-center gap-3
                           shadow-lg hover:shadow-xl
                           disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                           group relative overflow-hidden"
                >
                  {/* Animated background */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-green-600 to-blue-700 transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}></div>
                  
                  {/* Content */}
                  <span className="relative z-10 font-semibold text-lg">
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </span>
                  <ArrowRight 
                    size={20} 
                    className={`relative z-10 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} 
                  />
                  
                  {/* Loading spinner */}
                  {loading && (
                    <div className="relative z-10 ml-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    </div>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative flex items-center py-6">
                <div className="flex-grow border-t border-gray-200/50"></div>
                <span className="flex-shrink mx-4 text-gray-400 text-sm font-medium">Already have an account?</span>
                <div className="flex-grow border-t border-gray-200/50"></div>
              </div>

              {/* Login Link */}
              <div className="text-center">
                <Link
                  to="/login"
                  className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 
                           font-semibold transition-all duration-300 hover:underline underline-offset-4"
                >
                  <span>Sign in to your account</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-6">
            <p className="text-xs text-gray-500">
              By registering, you agree to our{' '}
              <Link to="/terms" className="hover:text-blue-600 transition-colors">Terms</Link> and{' '}
              <Link to="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Register;