import { ExternalLink, Github, Code, Smartphone, Building, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";

const ProjectsSection = () => {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const toggleFlip = (index: number) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const languageLogos = [
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', alt: 'Node.js', top: '15%', left: '10%', delay: 0.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', alt: 'MongoDB', top: '35%', right: '15%', delay: 1 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', alt: 'Express', top: '55%', left: '20%', delay: 1.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg', alt: 'Django', top: '25%', right: '8%', delay: 2 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', alt: 'PostgreSQL', top: '45%', left: '5%', delay: 2.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg', alt: 'Supabase', top: '65%', right: '12%', delay: 3 },
  ];

  const projects = [
    {
      title: "Blue App",
      description: "A digital marketplace for campus students to buy/sell notes, find tutors, promote services, and share events. Built with modern web technologies and intuitive user experience.",
      icon: Briefcase,
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      githubUrl: "https://github.com/kaisafestus/Blueapp.git",
      liveUrl: "#",
      featured: true
    },
    {
      title: "My Portfolio",
      description: "A mobile & USSD-based informal jobs and skills-matching platform helping Kenyans access work opportunities through innovative technology solutions.",
      icon: Smartphone,
      technologies: ["React Native", "Django", "PostgreSQL", "USSD"],
      githubUrl: "https://github.com/kaisafestus/EngKaisa.git",
      liveUrl: "#",
      featured: true
    },
    {
      title: "Hostel Management System",
      description: "A comprehensive web-based system for hostel allocation, management, and payments with real-time tracking and automated processes.",
      icon: Building,
      technologies: ["React", "Supabase", "Tailwind CSS", "TypeScript"],
      githubUrl: "https://github.com/kaisafestus/hostelmanagementsystem.git",
      liveUrl: "#",
      featured: false
    },
    {
      title: "Professional Website",
      description: "Personal portfolio designed with modern UI/UX, smooth animations, and responsive layout. Showcasing projects and professional experience.",
      icon: Code,
      technologies: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
      githubUrl: "https://github.com/kaisafestus/profsphere.git",
      liveUrl: "#",
      featured: false
    }
  ];

  return (
    <section id="projects" className="section-padding bg-background/50 text-white relative overflow-hidden">
      {/* Animated Language Logos */}
      {languageLogos.map((logo, index) => (
        <motion.img
          key={index}
          src={logo.src}
          alt={logo.alt}
          className="absolute z-0 w-10 h-10 rounded-lg shadow-lg drop-shadow-glow opacity-60"
          style={{
            top: logo.top,
            left: logo.left ? `${logo.left}` : 'auto',
            right: logo.right ? `${logo.right}` : 'auto',
          }}
          initial={{ opacity: 0, scale: 0.5, x: -50 }}
          animate={{
            opacity: [0, 0.6, 0.3, 0.6, 0],
            scale: [0.5, 1.1, 0.7, 1, 0.5],
            x: [0, 15, -15, 8, 0],
            y: [0, -10, 10, -5, 0],
            rotate: [0, 3, -3, 2, 0],
            filter: [
              'drop-shadow(0 0 3px #fff)',
              'drop-shadow(0 0 15px #00ff00)',
              'drop-shadow(0 0 3px #fff)',
            ],
          }}
          transition={{
            duration: 3.5 + index * 0.3,
            repeat: Infinity,
            ease: [0.68, -0.55, 0.265, 1.55],
            delay: logo.delay,
          }}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            A showcase of my recent work in web development, mobile apps, and digital solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isFlipped = flippedCards.has(index);
            return (
              <motion.div
                key={project.title}
                className={`relative w-full h-80 cursor-pointer animate-fade-in ${project.featured ? 'lg:col-span-1' : ''}`}
                style={{
                  animationDelay: `${index * 0.1}s`,
                  transformStyle: 'preserve-3d'
                }}
                onClick={() => toggleFlip(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Front Side */}
                <motion.div
                  className="absolute inset-0 w-full h-full"
                  style={{ backfaceVisibility: 'hidden' }}
                  initial={false}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <div className="gradient-card rounded-xl p-8 h-full flex flex-col items-center justify-center text-center shadow-glow hover:shadow-purple-glow hover-luminous transition-glow border border-border/50 reflection-light">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <Icon className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-3">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full">
                        Featured
                      </span>
                    )}
                    <p className="text-sm text-white/90 mt-4">
                      Click to learn more
                    </p>
                  </div>
                </motion.div>

                {/* Back Side */}
                <motion.div
                  className="absolute inset-0 w-full h-full"
                  style={{ backfaceVisibility: 'hidden' }}
                  initial={false}
                  animate={{ rotateY: isFlipped ? 0 : -180 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <div className="gradient-card rounded-xl p-6 h-full flex flex-col shadow-glow hover:shadow-purple-glow hover-luminous transition-glow border border-border/50 reflection-light">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-semibold text-white">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded-full">
                          Featured
                        </span>
                      )}
                    </div>

                    <p className="text-white/90 mb-4 leading-relaxed flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button asChild variant="outline" size="sm" className="flex-1">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          title={`View ${project.title} on GitHub`}
                        >
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </a>
                      </Button>
                      <Button asChild variant="default" size="sm" className="flex-1">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View live demo of ${project.title}`}
                          title={`Live Demo for ${project.title}`}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
