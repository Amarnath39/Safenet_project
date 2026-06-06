// import axios from 'axios'
// import React, { useState } from 'react'
// import Nav from './Nav'

// const Home = () => {

//      const [input, changeinput] = useState({
//             name: "",
//            email:"",
//            details:"",
//            location:""
//         })

//     const inputHandler = (e) => {
//         changeinput({...input, [e.target.name]: e.target.value })
//     }

//     const readValues = (e) => {
//         e.preventDefault();
//          axios.post("http://localhost:4001/safenet", input).then(
//              (response)=>{
//                 console.log("success",response.data)
//                  alert("✅ Report submitted successfully! Thank you for your support.");
//             }
//          ).catch()
//     }

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
//             {/* Animated Background Elements */}
//             <div className="absolute inset-0 overflow-hidden pointer-events-none">
//                 <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full animate-pulse"></div>
//                 <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-indigo-400/20 to-blue-500/20 rounded-full animate-bounce" style={{animationDuration: '3s'}}></div>
//                 <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-pink-500/20 rounded-full animate-ping" style={{animationDuration: '2s'}}></div>
//             </div>

//             <Nav/>

//             {/* Hero Section */}
//             <section className="relative z-10 min-h-screen flex items-center py-12 sm:py-16 lg:py-20">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
//                         <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
//                             <div className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold text-xs sm:text-sm shadow-lg animate-pulse">
//                                 <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                                     <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                                 </svg>
//                                 Kerala Police Initiative
//                             </div>

//                             <div className="space-y-2 sm:space-y-4">
//                                 <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
//                                     <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent drop-shadow-2xl">
//                                         SafeNet
//                                     </span>
//                                     <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent animate-pulse">
//                                         Against Drugs
//                                     </span>
//                                 </h1>
//                             </div>

//                             <p className="text-lg sm:text-xl lg:text-2xl text-blue-100 leading-relaxed font-medium max-w-2xl">
//                                 Join Kerala's most comprehensive initiative to combat drug abuse. Together, we create a safer, drug-free community for our future generations.
//                             </p>

//                             <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
//                                 <button className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-base sm:text-lg shadow-2xl hover:shadow-yellow-500/25 transform hover:scale-105 transition-all duration-300">
//                                     <svg className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 20 20">
//                                         <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//                                     </svg>
//                                     Report Now
//                                 </button>
//                                 <button className="group border-2 border-white/30 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg backdrop-blur-sm hover:bg-white/10 transform hover:scale-105 transition-all duration-300">
//                                     <svg className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2 group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
//                                     </svg>
//                                     Learn More
//                                 </button>
//                             </div>
//                         </div>

//                         <div className="relative order-1 lg:order-2">
//                             <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-2xl sm:rounded-3xl blur-xl sm:blur-2xl animate-pulse"></div>
//                             <div className="relative bg-white/10 backdrop-blur-md rounded-2xl sm:rounded-3xl p-1 sm:p-2 border border-white/20">
//                                 <img src="https://www.shutterstock.com/image-vector/hand-punches-word-drugs-concept-260nw-458869528.jpg" 
//                                      alt="SafeNet Hero" 
//                                      className="w-full h-auto rounded-xl sm:rounded-2xl shadow-2xl" />
//                             </div>

//                             {/* Floating Info Card */}
//                             <div className="absolute -top-3 -right-3 sm:-top-6 sm:-right-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl p-2 sm:p-4 animate-bounce" style={{animationDuration: '3s'}}>
//                                 <div className="text-center text-white">
//                                     <div className="text-lg sm:text-2xl mb-1">📞</div>
//                                     <h6 className="text-xs sm:text-sm font-bold mb-1">24/7 Hotline</h6>
//                                     <p className="text-sm sm:text-lg font-black text-yellow-400">100 | 1090</p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Statistics Section */}
//             <section className="relative z-10 py-12 sm:py-16 lg:py-20 bg-white/95 backdrop-blur-xl">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
//                         <div className="group bg-gradient-to-br from-blue-50 to-blue-100 p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-blue-200">
//                             <div className="text-center">
//                                 <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
//                                     <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
//                                         <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
//                                     </svg>
//                                 </div>
//                                 <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-blue-600 mb-1 sm:mb-2">5000+</h3>
//                                 <p className="text-sm sm:text-base text-gray-600 font-semibold">Cases Reported</p>
//                             </div>
//                         </div>

//                         <div className="group bg-gradient-to-br from-green-50 to-green-100 p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-green-200">
//                             <div className="text-center">
//                                 <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
//                                     <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
//                                         <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
//                                     </svg>
//                                 </div>
//                                 <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-green-600 mb-1 sm:mb-2">200+</h3>
//                                 <p className="text-sm sm:text-base text-gray-600 font-semibold">Awareness Programs</p>
//                             </div>
//                         </div>

//                         <div className="group bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-yellow-200">
//                             <div className="text-center">
//                                 <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
//                                     <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
//                                         <path fillRule="evenodd" d="M2.5 3A1.5 1.5 0 001 4.5v4A1.5 1.5 0 002.5 10h6A1.5 1.5 0 0010 8.5v-4A1.5 1.5 0 008.5 3h-6zm11 2A1.5 1.5 0 0012 6.5v7a1.5 1.5 0 001.5 1.5h4a1.5 1.5 0 001.5-1.5v-7A1.5 1.5 0 0017.5 5h-4zm-10 7A1.5 1.5 0 002 13.5v2A1.5 1.5 0 003.5 17h6a1.5 1.5 0 001.5-1.5v-2A1.5 1.5 0 009.5 12h-6z" clipRule="evenodd" />
//                                     </svg>
//                                 </div>
//                                 <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-yellow-600 mb-1 sm:mb-2">50+</h3>
//                                 <p className="text-sm sm:text-base text-gray-600 font-semibold">Community Partners</p>
//                             </div>
//                         </div>

//                         <div className="group bg-gradient-to-br from-red-50 to-red-100 p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-red-200">
//                             <div className="text-center">
//                                 <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
//                                     <svg className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
//                                         <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
//                                     </svg>
//                                 </div>
//                                 <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-red-600 mb-1 sm:mb-2">14</h3>
//                                 <p className="text-sm sm:text-base text-gray-600 font-semibold">Districts Covered</p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* About Section */}
//             <section className="relative z-10 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700">
//                 <div className="absolute inset-0 bg-black/20"></div>
//                 <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="text-center mb-12 sm:mb-16">
//                         <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6">About SafeNet Initiative</h2>
//                         <p className="text-base sm:text-lg lg:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
//                             Kerala Police's comprehensive approach to creating a drug-free state through community engagement and advanced enforcement strategies.
//                         </p>
//                     </div>

//                     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
//                         <div className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
//                             <div className="text-center text-white">
//                                 <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
//                                     <svg className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-black" fill="currentColor" viewBox="0 0 20 20">
//                                         <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                                     </svg>
//                                 </div>
//                                 <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Our Mission</h3>
//                                 <p className="text-sm sm:text-base text-blue-100 leading-relaxed">To eradicate drug abuse in Kerala through comprehensive awareness programs, strict enforcement, and active community participation.</p>
//                             </div>
//                         </div>

//                         <div className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
//                             <div className="text-center text-white">
//                                 <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
//                                     <svg className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
//                                         <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
//                                     </svg>
//                                 </div>
//                                 <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Community First</h3>
//                                 <p className="text-sm sm:text-base text-blue-100 leading-relaxed">Engaging citizens, schools, colleges, and local organizations to build a strong network against drug trafficking and abuse.</p>
//                             </div>
//                         </div>

//                         <div className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 md:col-span-2 lg:col-span-1">
//                             <div className="text-center text-white">
//                                 <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
//                                     <svg className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
//                                         <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                                     </svg>
//                                 </div>
//                                 <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Proven Results</h3>
//                                 <p className="text-sm sm:text-base text-blue-100 leading-relaxed">Significant reduction in drug-related crimes and increased awareness among youth through our targeted interventions.</p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Report Section */}
//             <section className="relative z-10 py-12 sm:py-16 lg:py-20 bg-white/95 backdrop-blur-xl" id="report">
//                 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="text-center mb-8 sm:mb-12">
//                         <h2 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4 sm:mb-6">
//                             Report Suspicious Activity
//                         </h2>
//                         <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
//                             Your vigilance helps protect our community. Report any suspicious drug-related activities anonymously and securely.
//                         </p>
//                     </div>

//                     <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl sm:rounded-3xl shadow-2xl border border-blue-100 p-6 sm:p-8 lg:p-12">
//                         <form onSubmit={readValues} className="space-y-4 sm:space-y-6">
//                             <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//                                 <div className="group">
//                                     <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-indigo-600 transition-colors">
//                                         Full Name
//                                     </label>
//                                     <input
//                                         type="text"
//                                         name="name"
//                                         value={input.name}
//                                         onChange={inputHandler}
//                                         className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-200 text-gray-800 placeholder-gray-400 text-sm sm:text-base"
//                                         placeholder="Enter your full name"
//                                         required
//                                     />
//                                 </div>

//                                 <div className="group">
//                                     <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-indigo-600 transition-colors">
//                                         Email Address
//                                     </label>
//                                     <input
//                                         type="email"
//                                         name="email"
//                                         value={input.email}
//                                         onChange={inputHandler}
//                                         className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-200 text-gray-800 placeholder-gray-400 text-sm sm:text-base"
//                                         placeholder="Enter your email"
//                                         required
//                                     />
//                                 </div>
//                             </div>

//                             <div className="group">
//                                 <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-indigo-600 transition-colors">
//                                     Location
//                                 </label>
//                                 <input
//                                     type="text"
//                                     name="location"
//                                     value={input.location}
//                                     onChange={inputHandler}
//                                     className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-200 text-gray-800 placeholder-gray-400 text-sm sm:text-base"
//                                     placeholder="Specify the location of suspicious activity"
//                                     required
//                                 />
//                             </div>

//                             <div className="group">
//                                 <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-indigo-600 transition-colors">
//                                     Details of Suspicious Activity
//                                 </label>
//                                 <textarea
//                                     name="details"
//                                     value={input.details}
//                                     onChange={inputHandler}
//                                     rows="4"
//                                     className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all duration-200 text-gray-800 placeholder-gray-400 resize-none text-sm sm:text-base"
//                                     placeholder="Provide detailed information about the suspicious activity..."
//                                     required
//                                 ></textarea>
//                             </div>

//                             <div className="text-center pt-2 sm:pt-4">
//                                 <button
//                                     type="submit"
//                                     className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-base sm:text-lg rounded-lg sm:rounded-xl hover:from-indigo-700 hover:to-purple-700 focus:ring-4 focus:ring-indigo-200 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl w-full sm:w-auto"
//                                 >
//                                     <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                                         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414-1.414l-4 4a1 1 0 000 1.414l4 4a1 1 0 001.414 0l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
//                                     </svg>
//                                     Submit Report Securely
//                                 </button>
//                             </div>
//                         </form>

//                         <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-blue-50 rounded-lg sm:rounded-xl border border-blue-200">
//                             <div className="flex items-start space-x-2 sm:space-x-3">
//                                 <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                                     <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
//                                 </svg>
//                                 <div>
//                                     <h4 className="font-bold text-blue-800 mb-1 text-sm sm:text-base">Privacy & Security</h4>
//                                     <p className="text-xs sm:text-sm text-blue-700">
//                                         Your report is encrypted and handled with complete confidentiality. Personal information is protected according to Kerala Police privacy policies.
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Resources Section */}
//             <section className="relative z-10 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-800 via-blue-800 to-indigo-800">
//                 <div className="absolute inset-0 bg-black/30"></div>
//                 <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="text-center mb-12 sm:mb-16">
//                         <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6">Educational Resources</h2>
//                         <p className="text-base sm:text-lg lg:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
//                             Empower yourself and your community with knowledge about drug abuse prevention and awareness.
//                         </p>
//                     </div>

//                     <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
//                         <div className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
//                             <div className="text-white">
//                                 <div className="flex items-center mb-4 sm:mb-6">
//                                     <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl sm:rounded-2xl flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
//                                         <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
//                                             <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.736 6.979C9.208 6.193 9.696 6 10 6c.304 0 .792.193 1.264.979a1 1 0 001.715-1.029C12.279 4.784 11.232 4 10 4s-2.279.784-2.979 1.95c-.285.475-.507 1-.67 1.55H6a1 1 0 000 2h.013a9.358 9.358 0 000 1H6a1 1 0 100 2h.351c.163.55.385 1.075.67 1.55C7.721 15.216 8.768 16 10 16s2.279-.784 2.979-1.95a1 1 0 10-1.715-1.029C10.792 13.807 10.304 14 10 14c-.304 0-.792-.193-1.264-.979a4.265 4.265 0 01-.264-.521H9a1 1 0 100-2h-.013a7.78 7.78 0 010-1H9a1 1 0 000-2h-.528c.04-.184.127-.35.264-.521z" clipRule="evenodd" />
//                                         </svg>
//                                     </div>
//                                     <h3 className="text-xl sm:text-2xl font-bold">Understanding Narcotics</h3>
//                                 </div>
//                                 <p className="text-sm sm:text-base text-blue-100 leading-relaxed mb-4 sm:mb-6">Comprehensive guide on different types of drugs, their effects on the body and mind, and the legal consequences of drug abuse.</p>
//                                 <button className="group/btn border-2 border-white/30 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-bold hover:bg-white/10 transition-all duration-300 text-sm sm:text-base">
//                                     <span className="group-hover/btn:animate-pulse">Learn More</span>
//                                 </button>
//                             </div>
//                         </div>

//                         <div className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
//                             <div className="text-white">
//                                 <div className="flex items-center mb-4 sm:mb-6">
//                                     <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl sm:rounded-2xl flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
//                                         <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
//                                             <path fillRule="evenodd" d="M18 3a1 1 0 00-1.447-.894L8.763 6H5a3 3 0 000 6h.28l1.771 5.316A1 1 0 008 18h1a1 1 0 001-1v-4.382l6.553 3.276A1 1 0 0018 15V3z" clipRule="evenodd" />
//                                         </svg>
//                                     </div>
//                                     <h3 className="text-xl sm:text-2xl font-bold">Prevention Strategies</h3>
//                                 </div>
//                                 <p className="text-sm sm:text-base text-blue-100 leading-relaxed mb-4 sm:mb-6">Practical guides for students, parents, and youth to resist peer pressure, recognize warning signs, and avoid addiction.</p>
//                                 <button className="group/btn border-2 border-white/30 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-bold hover:bg-white/10 transition-all duration-300 text-sm sm:text-base">
//                                     <span className="group-hover/btn:animate-pulse">Get Guide</span>
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* Footer */}
//             <footer className="relative z-10 bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-8 sm:py-12">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
//                         <div className="text-center md:text-left">
//                             <h3 className="text-2xl sm:text-3xl font-black mb-2">SafeNet Initiative</h3>
//                             <p className="text-blue-200 text-base sm:text-lg">Kerala Police Against Drugs</p>
//                         </div>
//                         <div className="text-center md:text-right space-y-2">
//                             <p className="text-base sm:text-lg">Emergency Hotline: <span className="font-black text-yellow-400 text-lg sm:text-xl">100 | 1090</span></p>
//                             <p className="text-blue-200 text-sm sm:text-base">&copy; 2025 Kerala Police SafeNet Initiative. All Rights Reserved.</p>
//                         </div>
//                     </div>
//                 </div>
//             </footer>
//         </div>
//     )
// }

// export default Home;

// .................................................

import axios from "axios";
import React, { useState } from "react";
import Nav from "./Nav";

const Home = () => {
  const [input, changeinput] = useState({
    name: "",
    email: "",
    details: "",
    location: "",
  });

  const [image, setImage] = useState(null);

  const inputHandler = (e) => {
    changeinput({ ...input, [e.target.name]: e.target.value });
  };

  const imageHandler = (e) => {
    setImage(e.target.files[0]);
  };


  const readValues = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!input.name || !input.email || !input.details || !input.location) {
      alert("❌ Please fill in all required fields.");
      return;
    }
    
    // Show submitting alert
    alert("📤 Submitting your report... Please wait.");
    
    const formData = new FormData();
    formData.append('name', input.name);
    formData.append('email', input.email);
    formData.append('details', input.details);
    formData.append('location', input.location);
    if (image) {
      formData.append('image', image);
    }

    console.log("Submitting form data:", {
      name: input.name,
      email: input.email,
      details: input.details,
      location: input.location,
      hasImage: !!image
    });

    axios
      .post("http://localhost:4001/yodh", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      .then((response) => {
        console.log("success", response.data);
        alert("✅ Report submitted successfully! Thank you for your support.");
        // Reset form
        changeinput({
          name: "",
          email: "",
          details: "",
          location: "",
        });
        setImage(null);
        // Clear file input
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.value = '';
      })
      .catch((err) => {
        console.error("Submission error:", err);
        if (err.response) {
          console.error("Server response:", err.response.data);
          alert(`❌ Server error: ${err.response.data.error || 'Please try again'}`);
        } else if (err.request) {
          alert("❌ Network error: Cannot connect to server. Please check if backend is running.");
        } else {
          alert("❌ Error submitting report. Please try again.");
        }
      });
  };

  return (
    <div>
      <Nav />

      {/* Hero Section */}
      <section className="bg-dark text-light text-center p-5">
        <div className="container">
          <h1 className="display-3 fw-bold">
            SafeNet <span className="text-warning">Against Drugs</span>
          </h1>
          <p className="lead mt-3">
            Join Kerala’s most comprehensive initiative to combat drug abuse.
            Together, we create a safer, drug-free community.
          </p>
          <div className="mt-4">
            <button className="btn btn-warning btn-lg me-2">
              🚨 Report Now
            </button>
            <button className="btn btn-outline-light btn-lg">ℹ️ Learn More</button>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <div className="row g-4">
            <div className="col-md-3">
              <div className="card shadow border-primary">
                <div className="card-body">
                  <h2 className="text-primary fw-bold">5000+</h2>
                  <p className="fw-semibold">Cases Reported</p>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow border-success">
                <div className="card-body">
                  <h2 className="text-success fw-bold">200+</h2>
                  <p className="fw-semibold">Awareness Programs</p>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow border-warning">
                <div className="card-body">
                  <h2 className="text-warning fw-bold">50+</h2>
                  <p className="fw-semibold">Community Partners</p>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow border-danger">
                <div className="card-body">
                  <h2 className="text-danger fw-bold">14</h2>
                  <p className="fw-semibold">Districts Covered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-5 bg-primary text-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">About SafeNet Initiative</h2>
          <p className="lead mb-5">
            Kerala Police's comprehensive approach to creating a drug-free state
            through community engagement and advanced enforcement strategies.
          </p>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card bg-dark text-light shadow">
                <div className="card-body">
                  <h5 className="fw-bold">🎯 Our Mission</h5>
                  <p>
                    Eradicate drug abuse through awareness programs, strict
                    enforcement, and community participation.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-dark text-light shadow">
                <div className="card-body">
                  <h5 className="fw-bold">🤝 Community First</h5>
                  <p>
                    Engaging citizens, schools, and local organizations to build
                    a strong network against drugs.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-dark text-light shadow">
                <div className="card-body">
                  <h5 className="fw-bold">📊 Proven Results</h5>
                  <p>
                    Reduced drug-related crimes and increased awareness among
                    youth via targeted interventions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Report Form */}
      <section className="py-5 bg-light" id="report">
        <div className="container">
          <h2 className="text-center fw-bold text-primary mb-4">
            Report Suspicious Activity
          </h2>
          <form className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                value={input.name}
                onChange={inputHandler}
                className="form-control"
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={input.email}
                onChange={inputHandler}
                className="form-control"
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                value={input.location}
                onChange={inputHandler}
                className="form-control"
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">Details</label>
              <textarea
                name="details"
                value={input.details}
                onChange={inputHandler}
                className="form-control"
                rows="4"
                required
              ></textarea>
            </div>

            <div className="col-12">
              <label className="form-label">Upload Image (Optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={imageHandler}
                className="form-control"
              />
            </div>

            <div className="col-12 text-center">
              <button type="button" className="btn btn-primary btn-lg" onClick={readValues}>
                ✅ Submit Report
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;

