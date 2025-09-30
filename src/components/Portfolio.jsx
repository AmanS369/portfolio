import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Code2, 
  Calendar, 
  Award, 
  GraduationCap,
  Briefcase,
  ExternalLink,
  BookOpen,
  User,
  Download,
  Menu,
  X
} from 'lucide-react';
import { portfolioData } from '../data/mockData';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [skillsFilter, setSkillsFilter] = useState('All');

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false); // Close mobile menu when section is clicked
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  // Get unique skill categories
  const skillCategories = ['All', ...new Set(portfolioData.techStack.map(tech => tech.category))];

  // Filter skills based on active filter
  const filteredSkills = skillsFilter === 'All' 
    ? portfolioData.techStack 
    : portfolioData.techStack.filter(tech => tech.category === skillsFilter);

  // Scroll spy functionality
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'experience', 'skills', 'education', 'achievements', 'projects', 'blogs', 'contact'];
      const scrollPosition = window.scrollY + 100; // Offset for navbar height

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FEF3E2' }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/20 border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Name - Responsive */}
            <div className="flex items-center space-x-2 min-w-0 flex-shrink-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-800 truncate">Aman Singh</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-3 xl:space-x-6">
              {[
                { id: 'about', label: 'About' },
                { id: 'experience', label: 'Experience' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'achievements', label: 'Achievements' },
                { id: 'projects', label: 'Projects' },
                { id: 'blogs', label: 'Blogs' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 xl:px-4 py-2 rounded-lg transition-all duration-300 text-sm xl:text-base whitespace-nowrap ${
                    activeSection === item.id 
                      ? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-lg' 
                      : 'text-gray-700 hover:bg-white/30 hover:text-orange-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-700 hover:bg-white/30 transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-white/20">
              <div className="grid grid-cols-2 gap-2 mt-4">
                {[
                  { id: 'about', label: 'About' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'skills', label: 'Skills' },
                  { id: 'education', label: 'Education' },
                  { id: 'achievements', label: 'Achievements' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'blogs', label: 'Blogs' },
                  { id: 'contact', label: 'Contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-4 py-3 rounded-lg transition-all duration-300 text-sm ${
                      activeSection === item.id 
                        ? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-lg' 
                        : 'text-gray-700 hover:bg-white/30 hover:text-orange-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="pt-16 sm:pt-20">
        {/* Hero Section */}
        <section id="about" className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <Card className="backdrop-blur-lg bg-white/30 border-white/20 shadow-xl">
              <CardContent className="p-6 sm:p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row items-center space-y-6 lg:space-y-0 lg:space-x-12">
                  <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 flex items-center justify-center shadow-2xl flex-shrink-0">
                    <User className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-white" />
                  </div>
                  <div className="flex-1 text-center lg:text-left">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-4 leading-tight">
                      {portfolioData.personal.name}
                    </h1>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl text-orange-600 mb-4 sm:mb-6 font-semibold">
                      {portfolioData.personal.title}
                    </h2>
                    <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed max-w-none lg:max-w-3xl">
                      {portfolioData.personal.bio}
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4">
                      <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg">
                        <Download className="w-4 h-4 mr-2" />
                        Download Resume
                      </Button>
                      <Button variant="outline" className="border-orange-300 text-orange-600 hover:bg-orange -50 ">
                        <Mail className="w-4 h-4 mr-2" />
                        Contact Me
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Work Experience</h2>
              <p className="text-base sm:text-lg text-gray-600">Building innovative solutions across different domains</p>
            </div>
            <div className="space-y-8">
              {portfolioData.experience.map((exp) => (
                <Card key={exp.id} className="backdrop-blur-lg bg-white/40 border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl text-gray-800 mb-2">{exp.title}</CardTitle>
                        <div className="flex items-center space-x-4 text-orange-600 font-semibold">
                          <span className="flex items-center">
                            <Briefcase className="w-4 h-4 mr-2" />
                            {exp.company}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-2" />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-700 border-orange-200">
                        {exp.duration}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {exp.description.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="skills" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Technical Skills</h2>
              <p className="text-base sm:text-lg text-gray-600 mb-6">Technologies I work with</p>
              
              {/* Skills Filter - Glassmorphism Design */}
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
                {skillCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSkillsFilter(category)}
                    className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-xl backdrop-blur-lg border ${
                      skillsFilter === category
                        ? 'bg-gradient-to-r from-orange-500/80 to-orange-600/80 text-white shadow-lg shadow-orange-200/50 border-orange-300/30'
                        : 'bg-white/35 text-gray-700 hover:bg-white/50 hover:shadow-lg border-white/20 shadow-md'
                    }`}
                    style={{
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                    }}
                  >
                    {category}
                    {category !== 'All' && (
                      <span className={`ml-2 px-2 py-0.5 rounded-full text-xs backdrop-blur-sm transition-all duration-300 ${
                        skillsFilter === category
                          ? 'bg-white/25 text-white border border-white/20'
                          : 'bg-orange-100/80 text-orange-700 border border-orange-200/30'
                      }`}>
                        {portfolioData.techStack.filter(tech => tech.category === category).length}
                      </span>
                    )}
                    {category === 'All' && (
                      <span className={`ml-2 px-2 py-0.5 rounded-full text-xs backdrop-blur-sm transition-all duration-300 ${
                        skillsFilter === category
                          ? 'bg-white/25 text-white border border-white/20'
                          : 'bg-orange-100/80 text-orange-700 border border-orange-200/30'
                      }`}>
                        {portfolioData.techStack.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
            
            <Card className="backdrop-blur-lg bg-white/40 border-white/20 shadow-lg">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                {/* Animated skills grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">
                    {filteredSkills.map((tech, index) => {
  const Icon = tech.icon; // define the component here
  return (
    <div 
      key={tech.name} 
      className="flex flex-col items-center p-3 sm:p-4 rounded-xl backdrop-blur-lg bg-white/35 hover:bg-white/50 border border-white/20 hover:border-white/30 transition-all duration-500 hover:shadow-xl hover:scale-105 animate-fadeIn shadow-lg"
      style={{
        animationDelay: `${index * 50}ms`,
        backdropFilter: 'blur(15px)',
        WebkitBackdropFilter: 'blur(15px)',
      }}
    >
      <div className="text-2xl sm:text-3xl mb-2 transition-transform duration-300 hover:scale-110 filter drop-shadow-sm">
        <Icon />   {/* render icon component */}
      </div>
      <span className="text-xs sm:text-sm font-medium text-gray-700 text-center leading-tight mb-1">
        {tech.name}
      </span>
      <span
        className={`text-xs px-2 py-0.5 rounded-full backdrop-blur-sm border transition-all duration-300 ${
          skillsFilter === tech.category
            ? 'bg-orange-100/80 text-orange-700 font-medium border-orange-200/40 shadow-sm'
            : 'bg-white/40 text-orange-600 border-white/20'
        }`}
      >
        {tech.category}
      </span>
    </div>
  );
                      })}

                </div>
                
                {/* Show message when no skills match filter */}
                {filteredSkills.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No skills found for the selected category.</p>
                  </div>
                )}
                
                {/* Skills count indicator */}
                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600">
                    Showing <span className="font-semibold text-orange-600">{filteredSkills.length}</span> 
                    {skillsFilter === 'All' ? ' technologies' : ` ${skillsFilter.toLowerCase()} technologies`}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Education</h2>
            </div>
            <Card className="backdrop-blur-lg bg-white/40 border-white/20 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{portfolioData.education.degree}</h3>
                    <p className="text-lg text-orange-600 font-semibold mb-2">{portfolioData.education.institution}</p>
                    <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {portfolioData.education.duration}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {portfolioData.education.location}
                      </span>
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        GPA: {portfolioData.education.gpa}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Relevant Coursework:</p>
                      <div className="flex flex-wrap gap-2">
                        {portfolioData.education.coursework.map((course) => (
                          <Badge key={course} variant="secondary" className="bg-orange-100 text-orange-700">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Achievements</h2>
              <p className="text-base sm:text-lg text-gray-600">Recognition and accomplishments</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {portfolioData.achievements.map((achievement, index) => (
                <Card key={index} className="backdrop-blur-lg bg-white/40 border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center flex-shrink-0">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-gray-700 font-medium">{achievement}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Featured Projects</h2>
              <p className="text-base sm:text-lg text-gray-600">Showcasing my best work and innovations</p>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              {portfolioData.projects.map((project) => (
                <Card key={project.id} className="backdrop-blur-lg bg-white/40 border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-2xl text-gray-800 mb-2">{project.title}</CardTitle>
                    <p className="text-gray-600">{project.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Key Features:</h4>
                        <ul className="space-y-1">
                          {project.features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 mr-2 flex-shrink-0"></div>
                              <span className="text-sm text-gray-600">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Tech Stack:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <Badge key={tech} variant="secondary" className="bg-orange-100 text-orange-700">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex space-x-3 pt-4">
                        <Button variant="outline" size="sm" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </Button>
                        <Button variant="outline" size="sm" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Blogs Section */}
    <section id="blogs" className="py-12 sm:py-16 px-4 sm:px-6">
       <div className="max-w-6xl mx-auto">
    <div className="text-center mb-8 sm:mb-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Blogs</h2>
      <p className="text-base sm:text-lg text-gray-600">Sharing knowledge and insights</p>
    </div>
    <div className="grid md:grid-cols-2 gap-6">
      {portfolioData.blogs.map((blog) => (
        <Card
          key={blog.id}
          className="backdrop-blur-lg bg-white/40 border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <BookOpen className="w-8 h-8 text-orange-500" />
              <Badge
                variant="secondary"
                className="bg-orange-100 text-orange-700"
              >
                {blog.readTime}
              </Badge>
            </div>
            <CardTitle className="text-xl text-gray-800">{blog.title}</CardTitle>
            <p className="text-gray-600">{blog.excerpt}</p>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className="flex flex-wrap gap-1">
                {blog.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-xs border-orange-200 text-orange-600"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
               <a
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg shadow hover:bg-orange-600 transition-colors duration-200"
            >
              Read Blog
            </a>
            </div>
          
          
          </CardContent>
        </Card>
      ))}
    </div>
       </div>
    </section>


        {/* Contact Section */}
        <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Get In Touch</h2>
              <p className="text-base sm:text-lg text-gray-600">Let's connect and create something amazing together</p>
            </div>
            <Card className="backdrop-blur-lg bg-white/40 border-white/20 shadow-lg">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="text-gray-800 font-medium">{portfolioData.personal.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p className="text-gray-800 font-medium">{portfolioData.personal.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Location</p>
                        <p className="text-gray-800 font-medium">{portfolioData.personal.location}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-800">Follow Me</h3>
                    <div className="flex space-x-4">
                      <Button variant="outline" size="sm" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </Button>
                      <Button variant="outline" size="sm" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                        <Linkedin className="w-4 h-4 mr-2" />
                        LinkedIn
                      </Button>
                      <Button variant="outline" size="sm" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                        <Code2 className="w-4 h-4 mr-2" />
                        LeetCode
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-6 sm:py-8 px-4 sm:px-6 border-t border-white/20">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-sm sm:text-base text-gray-600">
              © 2025 Aman Singh. Built with ❤️
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Portfolio;