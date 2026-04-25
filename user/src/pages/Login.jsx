import React, { useState, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import config from '../pages/config';
import assets from '../assets/pcl_mart.svg';
import {
  Mail,
  Lock,
  EyeOff,
  Eye,
  ArrowRight,
  User,
  Smartphone,
  Shield,
  Sparkles
} from 'lucide-react';
import Navbar from '../components/Navbar';

const api = axios.create({
  baseURL: config.apiUrl,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  }
});

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const validateEmail = (email) => {
    if (!email) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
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
      case 'email':
        setErrors(prev => ({ ...prev, email: validateEmail(value) }));
        break;
      case 'password':
        setErrors(prev => ({ ...prev, password: validatePassword(value) }));
        break;
      default:
        break;
    }
  };

  const validateForm = () => {
    const newErrors = {
      email: validateEmail(formData.email),
      password: validatePassword(formData.password)
    };

    setErrors(newErrors);
    return !(newErrors.email || newErrors.password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      const response = await api.post('/user_login', formData);

      if (response.data && response.data.token && response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);
        await login(response.data);
        navigate('/profile');
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      console.error('Login Error:', error);
      setError(error.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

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
            <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"></div>
            
            {/* Decorative Elements */}
            <div className="absolute top-4 right-4">
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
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
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Welcome Back
                  </h1>
                  <p className="text-gray-600 font-medium">
                    Sign in to access your account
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
                  <Smartphone className="w-4 h-4 text-blue-500" />
                  <span>Fast</span>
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

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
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
                      placeholder="Enter your password"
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
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1 flex items-center space-x-1">
                      <span>•</span>
                      <span>{errors.password}</span>
                    </p>
                  )}
                </div>

                {/* Forgot Password */}
                <div className="text-right">
                  <Link
                    to="/forgot-password"
                    className="text-sm text-blue-600 hover:text-blue-700 transition-all duration-300 
                             font-medium hover:underline underline-offset-4"
                  >
                    Forgot your password?
                  </Link>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-2xl 
                           hover:from-blue-600 hover:to-purple-700 
                           transition-all duration-500 
                           transform hover:scale-[1.02] active:scale-95
                           flex items-center justify-center gap-3
                           shadow-lg hover:shadow-xl
                           disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                           group relative overflow-hidden"
                >
                  {/* Animated background */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}></div>
                  
                  {/* Content */}
                  <span className="relative z-10 font-semibold text-lg">
                    {loading ? 'Signing In...' : 'Sign In'}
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
                <span className="flex-shrink mx-4 text-gray-400 text-sm font-medium">or continue with</span>
                <div className="flex-grow border-t border-gray-200/50"></div>
              </div>

              {/* Social Login Options */}
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center space-x-2 py-3 px-4 border border-gray-200/50 rounded-2xl 
                                  hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-300
                                  backdrop-blur-sm">
                  <div className="w-5 h-5 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">Google</span>
                </button>
                <button className="flex items-center justify-center space-x-2 py-3 px-4 border border-gray-200/50 rounded-2xl 
                                  hover:border-blue-400 hover:bg-blue-50/50 transition-all duration-300
                                  backdrop-blur-sm">
                  <div className="w-5 h-5 bg-blue-600 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">Facebook</span>
                </button>
              </div>

              {/* Register Link */}
              <div className="text-center pt-4">
                <p className="text-gray-600">
                  Don't have an account?{' '}
                  <Link
                    to="/register"
                    className="text-blue-600 hover:text-blue-700 font-semibold transition-all duration-300
                             hover:underline underline-offset-4"
                  >
                    Create Account
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-6">
            <p className="text-xs text-gray-500">
              By signing in, you agree to our{' '}
              <Link to="/terms" className="hover:text-blue-600 transition-colors">Terms</Link> and{' '}
              <Link to="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;