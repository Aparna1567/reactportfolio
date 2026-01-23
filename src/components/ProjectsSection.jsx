// import { ArrowRight, ExternalLink, Github, ChevronUp, Star, Code, ChevronDown, MoveRight, Filter, Sparkles, Award, Zap, Play, Eye, Calendar, Users, X } from "lucide-react";
// import { useState, useRef } from "react";
// import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

// const projects = [
//   {
//     id: 8,
//     title: "QUICKAI",
//     category: "AI SaaS ",
//     description: "AI saas webapp build with PERN stack and Intigrated Gemini . OPEN SOURCE ",
//     image: "/projects/quick.png",
//     video: "/projects/videos/genaxix-demo.mp4",
//     tags: ["PERN Stack", "Clerk", "Google Gemini", "React", "Cloudinary", "Tailwind", "Clipdrop"],
//     demoUrl: "https://quick-ai-iota-blond.vercel.app",
//     githubUrl: "https://github.com/Aparna1567/QuickAI",
//     featured: true,
//     accentColor: "from-emerald-500 to-teal-600",
//     status: "Live",
//     highlights: ["Image Generation", "Article writer", "Blog Writter","Resume Reviewer"]
//   },
//   {
//     id: 7,
//     title: "Signalist",
//     category: "Stock Market App",
//     description: "Real Tie Stock Market App with live prices, search functionality and watchlist",
//     image: "/projects/stocks.png",
//     video: "/projects/videos/nauracare-demo.mp4",
//     tags: ["Next JS", "Tailwind", "Inngest", "CodeRabbit", "Better Auth"],
//     demoUrl: "https://signalist-ochre.vercel.app",
//     githubUrl: "https://github.com/Aparna1567/signalist",
//     featured: true,
//     accentColor: "from-emerald-500 to-teal-600",
//     status: "Live",
//     highlights: ["AI powered insights", "Daily news Summary", "Live prices","Interactive charts"]
//   },
//   {
//     id: 1,
//     title: "Modern Business Application",
//     category: "Business",
//     description: "Professional Business website perfect for Stratups, agencies and freelancers",
//     image: "/projects/business.png",
//     video: "/projects/videos/vante-demo.mp4",
//     tags: ["Next JS", "Typescript", "Tailwind"],
//     demoUrl: "https://businesswebsite-9xn4.vercel.app",
//     githubUrl: "https://github.com/Aparna1567/Businesswebsite",
//     featured: true,
//     accentColor: "from-purple-500 to-indigo-600",
//     status: "Live",
//     highlights: ["SEO friendly", "Multi-section business site", "Performance optimization"]
//   },
//   {
//     id: 2,
//     title: "Streamify",
//     category: "Real-time Communication",
//     description: "Chat platform with real-time messaging, media sharing, and user authentication.",
//     image: "/projects/stream.png",
//     video: "/projects/videos/converse-demo.mp4",
//     tags: ["MongoDB", "Node", "React", "Express","Tanstack Query"],
//     demoUrl: "https://streamify-video-bm8q.onrender.com/",
//     githubUrl: "https://github.com/Aparna1567/streamify-video",
//     featured: true,
//     accentColor: "from-blue-500 to-cyan-600",
//     status: "Live",
//     highlights: ["Real-time chat", "Media sharing", "User authentication"]
//   },
//   {
//     id: 3,
//     title: "Awwwards Webiste",
//     category: "3D Animation",
//     description: "Motion-first, Awwwards-inspired web experience where smooth GSAP animations and modern UI come together seamlessly",
//     image: "/projects/awwwards.png",
//     video: "/projects/videos/blogni-demo.mp4",
//     tags: ["React", "Tailwind", "GSAP"],
//     demoUrl: "https://aparna1567.github.io/animatedwebsite/",
//     githubUrl: "https://github.com/Aparna1567/Awwwardsproj",
//     accentColor: "from-amber-500 to-orange-600",
//     status: "Live",
//     highlights: ["Awwwards-inspired UX", "Cinematic GSAP Animations", "High performance build", "Modern UI with Tailwind"]
//   },
//   {
//     id: 4,
//     title: "Modern Cosmetics Brand Website",
//     category: "SASS/Bootstarp",
//     description: "Elegant cosmetics website focused on beauty-driven visuals, smooth interactions and refined shopping experience",
//     image: "/projects/cosmetics.png",
//     video: "/projects/videos/spendlix-demo.mp4",
//     tags: ["HTML", "CSS3", "SASS/SCSS", "Javascript"],
//     demoUrl: "https://aparna1567.github.io/cosmeticwebsite",
//     githubUrl: "https://github.com/Aparna1567/cosmeticswebsite",
//     accentColor: "from-rose-500 to-pink-600",
//     status: "Live",
//     highlights: ["Modular SCSS Architecture", "Responsive & Pixel-perfect", "Luxury-Inspired UI"]
//   },
//   {
//     id: 5,
//     title: "PowerGym - Modern Gym & Fitness website",
//     category: "SASS/Bootstarp",
//     description: "High energy Gym Platform combining bold layouts with high impact animations to create energetic digital workout experiences.",
//     image: "/projects/gymwebs.png",
//     video: "/projects/videos/eattoo-demo.mp4",
//     tags: ["HTML", "CSS3", "Bootstrap5", "Framer motion"],
//     demoUrl: "https://aparna1567.github.io/gymwebsite/",
//     githubUrl: "https://github.com/Aparna1567/gymwebsite",
//     accentColor: "from-violet-500 to-purple-600",
//     status: "Live",
//     highlights: ["Mobile-first fitness laypouts", "High-contrast visuals", "Smooth,performance-ready UI"]
//   },
//   {
//     id: 6,
//    title: "CRICKBUZZED - Live Cricket Score App",
//     category: "Frontend",
//     description: "A modern cricket score app delivering live match updates, player statistics, and future fixtures.Built with RapidAPI and optimized for all screen sizes",
//     image: "/projects/cricket.png",
//     video: "/projects/videos/jobque-demo.mp4",
//     tags: ["React", "RapidAPI", "Tailwind", "Vite","Hooks"],
//     demoUrl: "https://cricketbuzz-blush.vercel.app/",
//     githubUrl: "https://github.com/Aparna1567/cricketbuzz",
//     accentColor: "from-orange-500 to-red-600",
//     status: "Development",
//     highlights: ["Upcoming Match schedules", "Live match scores", "Player statistics"]
//   },
//   {
//     id: 9,
//     title: "Macbook Pro - Immersive 3D Product",
//     category: "3D Animation",
//     description: "Interactive Macbook Pro featuring real time 3D rendering, fluid transitions crafted using React, GSAP and Threejs",
//     image: "/projects/macbook.png",
//     video: "/projects/videos/blogni-demo.mp4",
//     tags: ["React", "Tailwind", "GSAP", "Three JS"],
//     demoUrl: "https://applewebsite-indol.vercel.app/",
//     githubUrl: "https://github.com/Aparna1567/Applewebsite",
//     accentColor: "from-amber-500 to-orange-600",
//     status: "Live",
//     highlights: ["Apple style UI", "Scroll Triger based cinematic transitions", "Fully Responsive design"]
//   },
//    {
//     id: 10,
//     title: "RIDENOVA - Car Rental Website",
//     category: "Frontend",
//     description: "Responsive and user-friendly car rental website offers clean interface and smooth interactions for seamless booking experience.",
//     image: "/projects/ridenova.png",
//     video: "/projects/videos/jobque-demo.mp4",
//     tags: ["React", "Tailwind", "Vite"],
//     demoUrl: "https://ridenova.vercel.app/",
//     githubUrl: "https://github.com/Aparna1567/ridenova",
//     accentColor: "from-orange-500 to-red-600",
//     status: "Development",
//     highlights: ["Cross-browser compatability", "Smooth UI interactions", "Easy to scale and extend features"]
//   },
//   {
//     id: 11,
//     title: "ZEITRO - Modern Watch Website",
//     category: "Frontend",
//     description: "A sleek modern watch e-commerce website built using React, ContextAPI delivering fast,elegant and responsive user experience.",
//     image: "/projects/zeitro.png",
//     video: "/projects/videos/jobque-demo.mp4",
//     tags: ["React", "ContextAPI", "Tailwind", "Vite"],
//     demoUrl: "https://zeitro.vercel.app/",
//     githubUrl: "https://github.com/Aparna1567/zeitro",
//     accentColor: "from-orange-500 to-red-600",
//     status: "Development",
//     highlights: ["Add-to-Cart Functionality", "Clean Luxury Layout", "Extensive Watch catalog"]
//   },
//   {
//     id: 12,
//     title: "ShoppyKart - Ecommerce Web App",
//     category: "Frontend",
//     description: "Fast and Scalable ecommerce platform featuring seamless product and fully functional add to cart experience",
//     image: "/projects/eccomerce.png",
//     video: "/projects/videos/jobque-demo.mp4",
//     tags: ["React", "Redux", "Tailwind", "Vite"],
//     demoUrl: "https://aparnashoppingweb.netlify.app/",
//     githubUrl: "https://github.com/Aparna1567/Ecommerceweb",
//     accentColor: "from-orange-500 to-red-600",
//     status: "Development",
//     highlights: ["Redux-powered cart system", "Fast build with Vite", "Scalable React Architecture"]
    
//   },

// ];

// const categoryColors = {
//   "AI SaaS ": "from-emerald-500/20 to-teal-600/20 text-emerald-600 border-emerald-500/30",
//   "Business": "from-purple-500/20 to-indigo-600/20 text-purple-600 border-purple-500/30",
//   "Real-time Communication": "from-blue-500/20 to-cyan-600/20 text-blue-600 border-blue-500/30",
//   "3D Animation": "from-amber-500/20 to-orange-600/20 text-amber-600 border-amber-500/30",
//   "SASS/Bootstarp": "from-rose-500/20 to-pink-600/20 text-rose-600 border-rose-500/30",
//   "Stock Market App": "from-violet-500/20 to-purple-600/20 text-violet-600 border-violet-500/30",
//   "Frontend": "from-orange-500/20 to-red-600/20 text-orange-600 border-orange-500/30"
// };

// export const ProjectsSection = () => {
//   const [showAll, setShowAll] = useState(false);
//   const [activeFilter, setActiveFilter] = useState("All");
//   const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
//   const [hoveredProject, setHoveredProject] = useState(null);
//   const [selectedVideo, setSelectedVideo] = useState(null);
//   const videoRef = useRef(null);
//   const sectionRef = useRef(null);
  
//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start end", "end start"]
//   });
  
//   const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
//   const opacityBg = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.2, 0.1]);

//   const filteredProjects = activeFilter === "All" 
//     ? projects 
//     : projects.filter(project => project.category === activeFilter);
  
//   const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

//   const categories = ["All", ...new Set(projects.map(project => project.category))];

//   const handleFilterChange = (category) => {
//     setActiveFilter(category);
//     setShowAll(false);
//     setIsMobileFilterOpen(false);
//   };

//   const handleVideoPlay = (project) => {
//     setSelectedVideo(project);
//   };

//   const handleCloseVideo = () => {
//     setSelectedVideo(null);
//     if (videoRef.current) {
//       videoRef.current.pause();
//       videoRef.current.currentTime = 0;
//     }
//   };

//   const ProjectHighlights = ({ highlights }) => (
//     <div className="space-y-2">
//       {highlights.map((highlight, index) => (
//         <div key={index} className="flex items-center gap-2 text-sm">
//           <div className="w-1.5 h-1.5 bg-primary rounded-full" />
//           <span className="text-muted-foreground">{highlight}</span>
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <section 
//       id="projects" 
//       className="relative min-h-screen py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-background to-primary/5"
//       ref={sectionRef}
//     >
//       {/* Clean Background */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-background" />
//       </div>

//       <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative">
//         {/* Header */}
//         <motion.div 
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <motion.div 
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
//             initial={{ scale: 0.8, opacity: 0 }}
//             whileInView={{ scale: 1, opacity: 1 }}
//             transition={{ delay: 0.2 }}
//             viewport={{ once: true }}
//           >
//             <Sparkles className="h-4 w-4" />
//             My Projects
//           </motion.div>

//           <motion.h2 
//             className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.1 }}
//             viewport={{ once: true }}
//           >
//             Project
//             <span className="block text-primary">Portfolio</span>
//           </motion.h2>

//           <motion.p 
//             className="text-lg text-muted-foreground max-w-2xl mx-auto"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             viewport={{ once: true }}
//           >
//             A collection of projects I've built to showcase my skills in full-stack development and modern web technologies.
//           </motion.p>
//         </motion.div>

//         {/* Simple Filter */}
//         <motion.div 
//           className="flex justify-center mb-12"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.3 }}
//           viewport={{ once: true }}
//         >
//           <div className="inline-flex flex-wrap justify-center gap-2">
//             {categories.map((category) => (
//               <motion.button
//                 key={category}
//                 onClick={() => handleFilterChange(category)}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
//                   activeFilter === category
//                     ? "bg-primary text-primary-foreground border-primary"
//                     : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
//                 }`}
//               >
//                 {category}
//               </motion.button>
//             ))}
//           </div>
//         </motion.div>

//         {/* Projects Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
//           <AnimatePresence mode="wait">
//             {displayedProjects.map((project, index) => (
//               <motion.div
//                 key={project.id}
//                 layout
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.9 }}
//                 transition={{ 
//                   duration: 0.6, 
//                   delay: index * 0.1,
//                   type: "spring",
//                   stiffness: 100
//                 }}
//                 className="group"
//                 onMouseEnter={() => setHoveredProject(project.id)}
//                 onMouseLeave={() => setHoveredProject(null)}
//               >
//                 <div className="relative bg-background border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                  
//                   {/* Image/Video Section */}
//                   <div className="relative h-48 overflow-hidden">
//                     <motion.img
//                       src={project.image}
//                       alt={project.title}
//                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                       loading="lazy"
//                     />
                    
//                     {/* Status Badge */}
//                     <div className="absolute top-3 right-3">
//                       <div className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
//                         project.status === "Live" 
//                           ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
//                           : "bg-amber-500/20 text-amber-600 border border-amber-500/30"
//                       }`}>
//                         {project.status}
//                       </div>
//                     </div>

//                     {/* Category Badge */}
//                     <div className="absolute top-3 left-3">
//                       <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border ${categoryColors[project.category]}`}>
//                         {project.category}
//                       </span>
//                     </div>

//                     {/* Hover Actions */}
//                     <motion.div 
//                       className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
//                     >
//                       {/* Video Play Button */}
//                       {/* <motion.button
//                         onClick={() => handleVideoPlay(project)}
//                         whileHover={{ scale: 1.1 }}
//                         whileTap={{ scale: 0.9 }}
//                         className="p-3 rounded-full backdrop-blur-sm border bg-white/20 text-white border-white/30 hover:bg-white/30 transition-all duration-300"
//                       >
//                         <Play size={20} />
//                       </motion.button> */}
                      
//                       {/* Code Button */}
//                       {/* <motion.a
//                         href={project.githubUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         whileHover={{ scale: 1.1 }}
//                         whileTap={{ scale: 0.9 }}
//                         className={`p-3 rounded-full backdrop-blur-sm border transition-all duration-300 ${
//                           project.githubUrl === "#" 
//                             ? "bg-gray-500/50 text-gray-300 border-gray-500/30 cursor-not-allowed"
//                             : "bg-white/20 text-white border-white/30 hover:bg-white/30"
//                         }`}
//                         onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
//                       >
//                         <Code size={20} />
//                       </motion.a> */}
//                     </motion.div>
//                   </div>

//                   {/* Content Section */}
//                   <div className="p-6 flex-1 flex flex-col">
//                     <div className="flex items-start justify-between mb-3">
//                       <h3 className="text-xl font-bold text-foreground">
//                         {project.title}
//                       </h3>
//                       {project.featured && (
//                         <motion.div 
//                           className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/20 text-amber-600 text-xs font-medium border border-amber-500/30"
//                           initial={{ scale: 0 }}
//                           animate={{ scale: 1 }}
//                           transition={{ delay: index * 0.1 + 0.3 }}
//                         >
//                           <Star size={12} className="fill-amber-500" /> 
//                           Featured
//                         </motion.div>
//                       )}
//                     </div>

//                     <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
//                       {project.description}
//                     </p>

//                     {/* Key Features */}
//                     <div className="mb-4">
//                       <ProjectHighlights highlights={project.highlights} />
//                     </div>

//                     {/* Tech Stack */}
//                     <div className="flex flex-wrap gap-2 mb-4">
//                       {project.tags.map((tag, tagIndex) => (
//                         <motion.span
//                           key={tagIndex}
//                           initial={{ opacity: 0, scale: 0.8 }}
//                           animate={{ opacity: 1, scale: 1 }}
//                           transition={{ delay: index * 0.1 + tagIndex * 0.05 + 0.4 }}
//                           className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/20"
//                         >
//                           {tag}
//                         </motion.span>
//                       ))}
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex gap-3 pt-4 border-t border-border">
//                       <motion.a
//                         href={project.demoUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         whileHover={{ scale: 1.02 }}
//                         whileTap={{ scale: 0.98 }}
//                         className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
//                           project.demoUrl === "#"
//                             ? "bg-muted text-muted-foreground cursor-not-allowed border border-border"
//                             : "bg-primary text-primary-foreground hover:bg-primary/90"
//                         }`}
//                         onClick={(e) => project.demoUrl === "#" && e.preventDefault()}
//                       >
//                         <Eye size={16} />
//                         {project.demoUrl === "#" ? "Coming Soon" : "Live Demo"}
//                       </motion.a>
                      
//                       <motion.a
//                         href={project.githubUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         whileHover={{ scale: 1.02 }}
//                         whileTap={{ scale: 0.98 }}
//                         className={`inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium border transition-all duration-300 ${
//                           project.githubUrl === "#"
//                             ? "bg-muted text-muted-foreground cursor-not-allowed border-border"
//                             : "bg-background text-foreground border-border hover:border-primary hover:bg-primary/5"
//                         }`}
//                         onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
//                       >
//                         <Github size={16} />
//                         Code
//                       </motion.a>
//                     </div>
//                   </div>

//                   {/* Accent Border */}
//                   <div className={`h-1 bg-gradient-to-r ${project.accentColor}`} />
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>

//         {/* Load More */}
//         {filteredProjects.length > 3 && (
//           <motion.div 
//             className="text-center mt-16"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//             viewport={{ once: true }}
//           >
//             <motion.button
//               onClick={() => setShowAll(!showAll)}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-medium transition-all duration-300 ${
//                 showAll
//                   ? "bg-muted text-foreground border border-border"
//                   : "bg-primary text-primary-foreground hover:bg-primary/90"
//               }`}
//             >
//               {showAll ? (
//                 <>
//                   <ChevronUp size={18} />
//                   Show Less
//                 </>
//               ) : (
//                 <>
//                   View More Projects
//                   <ArrowRight size={18} />
//                 </>
//               )}
//             </motion.button>
//           </motion.div>
//         )}

//         {/* Simple CTA */}
//         <motion.div 
//           className="text-center mt-20"
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <div className="bg-background border border-border rounded-2xl p-12 max-w-4xl mx-auto">
//             <motion.div
//               initial={{ scale: 0 }}
//               whileInView={{ scale: 1 }}
//               transition={{ delay: 0.2 }}
//               className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
//             >
//               <Zap className="h-4 w-4" />
//               Get In Touch
//             </motion.div>

//             <h3 className="text-2xl md:text-3xl font-bold mb-4">Like what you see?</h3>
//             <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
//               I'm always open to discussing new opportunities and interesting projects.
//             </p>
            
//             <div className="flex flex-col sm:flex-row justify-center gap-4">
//               <motion.a
//                 href="#contact"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
//               >
//                 Contact Me
//                 <ArrowRight size={18} />
//               </motion.a>
              
//               <motion.a
//                 href="https://github.com/Aparna1567/My-Projects"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium border border-border text-foreground hover:border-primary hover:bg-primary/5 transition-all duration-300"
//               >
//                 <Github size={18} />
//                 View GitHub
//               </motion.a>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       {/* Video Modal */}
//       <AnimatePresence>
//         {selectedVideo && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
//             onClick={handleCloseVideo}
//           >
//             <motion.div
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.8, opacity: 0 }}
//               transition={{ type: "spring", damping: 25 }}
//               className="relative bg-background rounded-2xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[80vh]"
//               onClick={(e) => e.stopPropagation()}
//             >
//               {/* Modal Header */}
//               <div className="flex items-center justify-between p-6 border-b border-border">
//                 <div>
//                   <h3 className="text-xl font-bold text-foreground">
//                     {selectedVideo.title} Demo
//                   </h3>
//                   <p className="text-muted-foreground text-sm">
//                     {selectedVideo.category}
//                   </p>
//                 </div>
//                 <motion.button
//                   onClick={handleCloseVideo}
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   className="p-2 rounded-full hover:bg-muted transition-colors duration-200"
//                 >
//                   <X size={24} />
//                 </motion.button>
//               </div>

//               {/* Video Player */}
//               <div className="aspect-video bg-black">
//                 <video
//                   ref={videoRef}
//                   src={selectedVideo.video}
//                   controls
//                   autoPlay
//                   className="w-full h-full object-contain"
//                   onEnded={handleCloseVideo}
//                 >
//                   Your browser does not support the video tag.
//                 </video>
//               </div>

//               {/* Modal Footer */}
//               <div className="p-6 border-t border-border">
//                 <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
//                   <p className="text-muted-foreground text-sm flex-1">
//                     Watch the demo of {selectedVideo.title} in action
//                   </p>
//                   <div className="flex gap-3">
//                     <motion.a
//                       href={selectedVideo.demoUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
//                         selectedVideo.demoUrl === "#"
//                           ? "bg-muted text-muted-foreground cursor-not-allowed border border-border"
//                           : "bg-primary text-primary-foreground hover:bg-primary/90"
//                       }`}
//                       onClick={(e) => selectedVideo.demoUrl === "#" && e.preventDefault()}
//                     >
//                       Visit Live Site
//                     </motion.a>
//                     <motion.a
//                       href={selectedVideo.githubUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className={`px-6 py-2 rounded-lg text-sm font-medium border transition-all duration-300 ${
//                         selectedVideo.githubUrl === "#"
//                           ? "bg-muted text-muted-foreground cursor-not-allowed border-border"
//                           : "bg-background text-foreground border-border hover:border-primary hover:bg-primary/5"
//                       }`}
//                       onClick={(e) => selectedVideo.githubUrl === "#" && e.preventDefault()}
//                     >
//                       View Code
//                     </motion.a>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };


// new 

import { ArrowRight, ExternalLink, Github, ChevronUp, Star, Code, ChevronDown, MoveRight, Filter, Sparkles, Award, Zap, Play, Eye, Calendar, Users, X } from "lucide-react";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const projects = [
   {
    id: 1,
    title: "ZEITRO - Modern Watch Website",
    category: "Frontend",
    description: "A sleek modern watch e-commerce website built using React, ContextAPI delivering fast,elegant and responsive user experience.",
    image: "/projects/zeitro.png",
    video: "/projects/videos/jobque-demo.mp4",
    tags: ["React", "ContextAPI", "Tailwind", "Vite"],
    demoUrl: "https://zeitro.vercel.app/",
    githubUrl: "https://github.com/Aparna1567/zeitro",
    accentColor: "from-orange-500 to-red-600",
    status: "Live",
    highlights: ["Add-to-Cart Functionality", "Clean Luxury Layout", "Extensive Watch catalog","SEO-Friendly Structure"]
  },
  {
    id: 2,
    title: "BiteBuzz –Food Ordering App",
    category: "Business Applications",
    description: "A MERN-based food delivery platform with secure Stripe payments and JWT authentication. ",
    image: "/projects/food.png",
    video: "/projects/videos/converse-demo.mp4",
    tags: ["MERN","JWT","Stripe"],
    demoUrl: "https://bitebuzz-frontend-42rk.onrender.com",
    githubUrl: "https://github.com/Aparna1567/Bitebuzz",
    featured: true,
    accentColor: "from-blue-500 to-cyan-600",
    status: "Live",
    highlights: ["Add-to-Cart Functionality", "Secure Admin Dashboard", "REST APIs & MongoDB Models","JWT Authentication"]
  },
  {
    id: 3,
    title: "RIDENOVA - Car Rental Website",
    category: "Frontend",
    description: "Responsive and user-friendly car rental website offers clean interface and smooth interactions for seamless booking experience.",
    image: "/projects/ridenova.png",
    video: "/projects/videos/jobque-demo.mp4",
    tags: ["React", "Tailwind", "Vite"],
    demoUrl: "https://ridenova.vercel.app/",
    githubUrl: "https://github.com/Aparna1567/ridenova",
    accentColor: "from-orange-500 to-red-600",
    status: "Live",
    highlights: ["Cross-browser compatability", "Smooth Booking Flow", "Easy to scale and extend features", "Clean UI & SEO friendly"]
  },
  {
    id: 4,
   title: "CRICKBUZZED - Live Cricket Score App",
    category: "Frontend",
    description: "A modern cricket score app delivering live match updates, player statistics, and future fixtures.Built with RapidAPI and optimized for all screen sizes",
    image: "/projects/cricket.png",
    video: "/projects/videos/jobque-demo.mp4",
    tags: ["React", "RapidAPI", "Tailwind","Hooks"],
    demoUrl: "https://cricketbuzz-blush.vercel.app/",
    githubUrl: "https://github.com/Aparna1567/cricketbuzz",
    accentColor: "from-orange-500 to-red-600",
    status: "Live",
    highlights: ["Upcoming Match schedules", "Live match scores", "Player statistics","RapidAPI Integration"]
  },
   {
    id: 5,
    title: "InvoiceAI – AI-Powered Invoice Automation Platform",
    category: "AI-Driven Systems",
    description: "An AI-powered invoice generation platform built using the MERN stack and Gemini AI,includes secure user dashboards with Clerk authentication.",
    image: "/projects/invai.png",
    video: "/projects/videos/converse-demo.mp4",
    tags: ["MERN","Gemini AI","Clerk","Tailwind"],
    demoUrl: "https://invoicefrontend-psi.vercel.app/",
    githubUrl: "https://github.com/Aparna1567/invoicefrontend",
    featured: true,
    accentColor: "from-blue-500 to-cyan-600",
    status: "Live",
    highlights: ["Invoice status Tracking", "Secure Dasdhboards", "REST APIs & MongoDB Models","AI Integration"]
  },
  {
    id: 6,
    title: "Streamify - Real Time Chat Application",
    category: "Business Applications",
    description: "A real-time chat platform built with MERN stack, enabling instant messaging, secure authentication,seamless media sharing.",
    image: "/projects/stream.png",
    video: "/projects/videos/converse-demo.mp4",
    tags: ["MERN","Tanstack Query","Vite","Tailwind"],
    demoUrl: "https://streamify-video-bm8q.onrender.com/",
    githubUrl: "https://github.com/Aparna1567/streamify-video",
    featured: true,
    accentColor: "from-blue-500 to-cyan-600",
    status: "Live",
    highlights: ["Responsive Chat Interface", "Typing Indicators & Message Read Status", "Media Sharing Support","Websocket & Secure Data Validation"]
  },
  
  {
    id: 7,
    title: "QUICKAI - AI-Powered SaaS Platform",
    category: "AI-Driven Systems",
    description: "A full-stack AI SaaS web application built using the PERN stack, integrating Gemini AI, ClipDrop, and Cloudinary to automate content creation and image processing.",
    image: "/projects/quick.png",
    video: "/projects/videos/genaxix-demo.mp4",
    tags: ["PERN Stack", "Clerk", "Gemini",  "Cloudinary"],
    demoUrl: "https://quick-ai-iota-blond.vercel.app",
    githubUrl: "https://github.com/Aparna1567/QuickAI",
    featured: true,
    accentColor: "from-emerald-500 to-teal-600",
    status: "Live",
    highlights: ["Text to Image Generation", "Article & Blog Titles", "Resume reviews","Background Removal"]
  },
   {
    id: 8,
    title: "Axora - Modern Business Application",
    category: "Business Applications",
    description: "A modern, professional business website designed for startups, agencies, and freelancers. Features a clean UI and conversion-focused design for showcasing services and blogs.",
    image: "/projects/business.png",
    video: "/projects/videos/vante-demo.mp4",
    tags: ["Next JS", "Typescript", "Tailwind"],
    demoUrl: "https://businesswebsite-9xn4.vercel.app",
    githubUrl: "https://github.com/Aparna1567/Businesswebsite",
    featured: true,
    accentColor: "from-purple-500 to-indigo-600",
    status: "Live",
    highlights: ["SEO friendly", "Multi-section business site", "Performance optimization","Easy Customization"]
  },
  
  {
    id: 9,
    title: "Signalist - Real-Time Stock Market Application",
    category: "Business Applications",
    description: "Stock Market App displays live stock prices with fast updates and accurate market data, includes powerful search functionality and a personalized watchlist",
    image: "/projects/stocks.png",
    video: "/projects/videos/nauracare-demo.mp4",
    tags: ["Next JS",  "Inngest", "CodeRabbit", "Better Auth"],
    demoUrl: "https://signalist-ochre.vercel.app",
    githubUrl: "https://github.com/Aparna1567/signalist",
    featured: true,
    accentColor: "from-emerald-500 to-teal-600",
    status: "Live",
    highlights: ["AI powered insights", "Daily news Summary", "Live prices","Interactive charts"]
  },
  {
    id: 10,
    title: "Awwwards Webiste - Motion-First Interactive Web Experience",
    category: "3D Graphics",
    description: "Motion-first, Awwwards-inspired web experience where smooth GSAP animations and modern UI come together seamlessly",
    image: "/projects/awwwards.png",
    video: "/projects/videos/blogni-demo.mp4",
    tags: ["React", "Tailwind", "GSAP"],
    demoUrl: "https://aparna1567.github.io/animatedwebsite/",
    githubUrl: "https://github.com/Aparna1567/Awwwardsproj",
    accentColor: "from-amber-500 to-orange-600",
    status: "Live",
    highlights: ["Awwwards-inspired UX", "Cinematic GSAP Animations", "High performance build", "Modern UI with Tailwind"]
  },
{
    id: 11,
    title: "ShoppyKart - Ecommerce Web App",
    category: "Frontend",
    description: "Fast and Scalable ecommerce platform featuring seamless product and fully functional add to cart experience",
    image: "/projects/eccomerce.png",
    video: "/projects/videos/jobque-demo.mp4",
    tags: ["React", "Redux", "Tailwind", "Vite"],
    demoUrl: "https://aparnashoppingweb.netlify.app/",
    githubUrl: "https://github.com/Aparna1567/Ecommerceweb",
    accentColor: "from-orange-500 to-red-600",
    status: "Development",
    highlights: ["Redux-powered cart system", "Fast build with Vite", "Scalable React Architecture","Clean & Modern UI"]
  },
 
  {
    id: 12,
    title: "Macbook Pro - Immersive 3D Product",
    category: "3D Graphics",
    description: "Interactive Macbook Pro featuring real time 3D rendering, fluid transitions crafted using React, GSAP and Threejs",
    image: "/projects/macbook.png",
    video: "/projects/videos/blogni-demo.mp4",
    tags: ["React", "Tailwind", "GSAP", "Three JS"],
    demoUrl: "https://applewebsite-indol.vercel.app/",
    githubUrl: "https://github.com/Aparna1567/Applewebsite",
    accentColor: "from-amber-500 to-orange-600",
    status: "Live",
    highlights: ["GSAP-Powered Fluid Animations","Apple style UI", "Scroll Triger based cinematic transitions", "Fully Responsive design"]
  },
];

const categoryColors = {
  "Frontend": "from-emerald-500/20 to-teal-600/20 text-emerald-600 border-emerald-500/30",
  "AI-Driven Systems": "from-purple-500/20 to-indigo-600/20 text-purple-600 border-purple-500/30",
  "Business Applications": "from-blue-500/20 to-cyan-600/20 text-blue-600 border-blue-500/30",
  "3D Graphics": "from-amber-500/20 to-orange-600/20 text-amber-600 border-amber-500/30",
  // "SASS/Bootstarp": "from-rose-500/20 to-pink-600/20 text-rose-600 border-rose-500/30",
  // "Stock Market App": "from-violet-500/20 to-purple-600/20 text-violet-600 border-violet-500/30",
  // "Frontend": "from-orange-500/20 to-red-600/20 text-orange-600 border-orange-500/30"
};

export const ProjectsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacityBg = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.2, 0.1]);

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);
  
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

  const categories = ["All", ...new Set(projects.map(project => project.category))];

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    setShowAll(false);
    setIsMobileFilterOpen(false);
  };

  const handleVideoPlay = (project) => {
    setSelectedVideo(project);
  };

  const handleCloseVideo = () => {
    setSelectedVideo(null);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const ProjectHighlights = ({ highlights }) => (
    <div className="space-y-2">
      {highlights.map((highlight, index) => (
        <div key={index} className="flex items-center gap-2 text-sm">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
          <span className="text-muted-foreground">{highlight}</span>
        </div>
      ))}
    </div>
  );

  return (
    <section 
      id="projects" 
      className="relative min-h-screen py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-background to-primary/5"
      ref={sectionRef}
    >
      {/* Clean Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-background" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Sparkles className="h-4 w-4" />
            My Projects
          </motion.div>

          <motion.h2 
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Project
            <span className="block text-primary">Portfolio</span>
          </motion.h2>

          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A collection of projects I've built to showcase my skills in full-stack development and modern web technologies.
          </motion.p>
        </motion.div>

        {/* Simple Filter */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => handleFilterChange(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
                  activeFilter === category
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className="group"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="relative bg-background border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                  
                  {/* Image/Video Section */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Status Badge */}
                    <div className="absolute top-3 right-3">
                      <div className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
                        project.status === "Live" 
                          ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-600 border border-amber-500/30"
                      }`}>
                        {project.status}
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border ${categoryColors[project.category]}`}>
                        {project.category}
                      </span>
                    </div>

                    {/* Hover Actions */}
                    <motion.div 
                      className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                    >
                      {/* Video Play Button */}
                      {/* <motion.button
                        onClick={() => handleVideoPlay(project)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 rounded-full backdrop-blur-sm border bg-white/20 text-white border-white/30 hover:bg-white/30 transition-all duration-300"
                      >
                        <Play size={20} />
                      </motion.button> */}
                      
                      {/* Code Button */}
                      {/* <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-3 rounded-full backdrop-blur-sm border transition-all duration-300 ${
                          project.githubUrl === "#" 
                            ? "bg-gray-500/50 text-gray-300 border-gray-500/30 cursor-not-allowed"
                            : "bg-white/20 text-white border-white/30 hover:bg-white/30"
                        }`}
                        onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
                      >
                        <Code size={20} />
                      </motion.a> */}
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-foreground">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <motion.div 
                          className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/20 text-amber-600 text-xs font-medium border border-amber-500/30"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: index * 0.1 + 0.3 }}
                        >
                          <Star size={12} className="fill-amber-500" /> 
                          Featured
                        </motion.div>
                      )}
                    </div>

                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    <div className="mb-4">
                      <ProjectHighlights highlights={project.highlights} />
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tagIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 + tagIndex * 0.05 + 0.4 }}
                          className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/20"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 border-t border-border">
                      <motion.a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                          project.demoUrl === "#"
                            ? "bg-muted text-muted-foreground cursor-not-allowed border border-border"
                            : "bg-primary text-primary-foreground hover:bg-primary/90"
                        }`}
                        onClick={(e) => project.demoUrl === "#" && e.preventDefault()}
                      >
                        <Eye size={16} />
                        {project.demoUrl === "#" ? "Coming Soon" : "Live Demo"}
                      </motion.a>
                      
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium border transition-all duration-300 ${
                          project.githubUrl === "#"
                            ? "bg-muted text-muted-foreground cursor-not-allowed border-border"
                            : "bg-background text-foreground border-border hover:border-primary hover:bg-primary/5"
                        }`}
                        onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
                      >
                        <Github size={16} />
                        Code
                      </motion.a>
                    </div>
                  </div>

                  {/* Accent Border */}
                  <div className={`h-1 bg-gradient-to-r ${project.accentColor}`} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More */}
        {filteredProjects.length > 3 && (
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.button
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-medium transition-all duration-300 ${
                showAll
                  ? "bg-muted text-foreground border border-border"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              {showAll ? (
                <>
                  <ChevronUp size={18} />
                  Show Less
                </>
              ) : (
                <>
                  View More Projects
                  <ArrowRight size={18} />
                </>
              )}
            </motion.button>
          </motion.div>
        )}

        {/* Simple CTA */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-background border border-border rounded-2xl p-12 max-w-4xl mx-auto">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Zap className="h-4 w-4" />
              Get In Touch
            </motion.div>

            <h3 className="text-2xl md:text-3xl font-bold mb-4">Like what you see?</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities and interesting projects.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
              >
                Contact Me
                <ArrowRight size={18} />
              </motion.a>
              
              <motion.a
                href="https://github.com/Aparna1567/My-Projects"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium border border-border text-foreground hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                <Github size={18} />
                View GitHub
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={handleCloseVideo}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative bg-background rounded-2xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    {selectedVideo.title} Demo
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {selectedVideo.category}
                  </p>
                </div>
                <motion.button
                  onClick={handleCloseVideo}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-full hover:bg-muted transition-colors duration-200"
                >
                  <X size={24} />
                </motion.button>
              </div>

              {/* Video Player */}
              <div className="aspect-video bg-black">
                <video
                  ref={videoRef}
                  src={selectedVideo.video}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                  onEnded={handleCloseVideo}
                >
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-border">
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                  <p className="text-muted-foreground text-sm flex-1">
                    Watch the demo of {selectedVideo.title} in action
                  </p>
                  <div className="flex gap-3">
                    <motion.a
                      href={selectedVideo.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        selectedVideo.demoUrl === "#"
                          ? "bg-muted text-muted-foreground cursor-not-allowed border border-border"
                          : "bg-primary text-primary-foreground hover:bg-primary/90"
                      }`}
                      onClick={(e) => selectedVideo.demoUrl === "#" && e.preventDefault()}
                    >
                      Visit Live Site
                    </motion.a>
                    <motion.a
                      href={selectedVideo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-6 py-2 rounded-lg text-sm font-medium border transition-all duration-300 ${
                        selectedVideo.githubUrl === "#"
                          ? "bg-muted text-muted-foreground cursor-not-allowed border-border"
                          : "bg-background text-foreground border-border hover:border-primary hover:bg-primary/5"
                      }`}
                      onClick={(e) => selectedVideo.githubUrl === "#" && e.preventDefault()}
                    >
                      View Code
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};