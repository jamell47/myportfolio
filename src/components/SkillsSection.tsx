import { Code, Database, Server, GitBranch, Smartphone, Globe } from "lucide-react";
import { motion } from "framer-motion";

const SkillsSection = () => {
  const languageLogos = [
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', alt: 'JavaScript', top: '10%', left: '5%', delay: 0 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', alt: 'TypeScript', top: '20%', right: '10%', delay: 0.3 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', alt: 'React', top: '30%', left: '15%', delay: 0.6 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', alt: 'Python', top: '40%', right: '5%', delay: 0.9 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', alt: 'Node.js', top: '50%', left: '20%', delay: 1.2 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', alt: 'Express', top: '60%', right: '15%', delay: 1.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', alt: 'MongoDB', top: '70%', left: '10%', delay: 1.8 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', alt: 'PostgreSQL', top: '15%', right: '20%', delay: 2.1 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg', alt: 'Django', top: '35%', left: '25%', delay: 2.4 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg', alt: 'Supabase', top: '55%', right: '25%', delay: 2.7 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', alt: 'HTML5', top: '75%', left: '30%', delay: 3 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', alt: 'CSS3', top: '25%', right: '30%', delay: 3.3 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', alt: 'Git', top: '45%', left: '35%', delay: 3.6 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', alt: 'VS Code', top: '65%', right: '35%', delay: 3.9 },
  ];
  const skillCategories = [
    {
      title: "Frontend",
      icon: Globe,
      skills: ["React", "Tailwind CSS", "Vite"],
      color: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Backend", 
      icon: Server,
      skills: ["Node.js", "Express", "Supabase", "Firebase","MySQL"],
      color: "text-green-500",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Database",
      icon: Database,
      skills: ["MySQL", "PostgreSQL", "MongoDB"],
      color: "text-purple-500", 
      bgColor: "bg-purple-500/10"
    },
    {
      title: "Mobile",
      icon: Smartphone,
      skills: ["React Native", "Progressive Web Apps","Flutter"],
      color: "text-orange-500",
      bgColor: "bg-orange-500/10"
    },
    {
      title: "Development",
      icon: Code,
      skills: ["JavaScript",  "Python", "REST APIs","Soap APIs"],
      color: "text-indigo-500",
      bgColor: "bg-indigo-500/10"
    },
    {
      title: "Tools & DevOps",
      icon: GitBranch,
      skills: ["Git/GitHub", "JWT Auth",  "Docker"],
      color: "text-red-500",
      bgColor: "bg-red-500/10"
    }
  ];

  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Skills & Technologies
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="group gradient-card p-6 rounded-xl shadow-glow hover:shadow-glow-strong hover-luminous transition-glow animate-fade-in reflection-light border border-border/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 ${category.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce`}>
                  <Icon className={`w-8 h-8 ${category.color}`} />
                </div>

                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Racing Technology Logos Template */}
        <div className="mt-16 relative overflow-hidden">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center gradient-text">
            Technology Stack
          </h3>
          <div className="relative w-full h-64 overflow-hidden">
            {/* Upper Row - Left to Right */}
            <motion.div
              className="absolute top-0 left-0 flex gap-8 items-center"
              animate={{ x: [-100, 100, -100] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {languageLogos.slice(0, 7).map((logo, index) => (
                <motion.div
                  key={`upper-${index}`}
                  className="group flex flex-col items-center p-4 gradient-card rounded-xl shadow-glow hover:shadow-glow-strong hover-luminous transition-glow border border-border/50 min-w-[120px]"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <motion.img
                    src={logo.src}
                    alt={logo.alt}
                    className="w-12 h-12 mb-2 drop-shadow-glow opacity-80"
                    animate={{
                      filter: [
                        'drop-shadow(0 0 5px #fff)',
                        'drop-shadow(0 0 20px #00ff00)',
                        'drop-shadow(0 0 5px #fff)',
                      ],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: [0.68, -0.55, 0.265, 1.55],
                      delay: index * 0.2,
                    }}
                    whileHover={{
                      filter: 'drop-shadow(0 0 15px rgba(0, 255, 0, 0.8))',
                      scale: 1.3
                    }}
                  />
                  <span className="text-xs text-muted-foreground text-center font-medium">
                    {logo.alt}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Lower Row - Right to Left */}
            <motion.div
              className="absolute bottom-0 right-0 flex gap-8 items-center"
              animate={{ x: [100, -100, 100] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {languageLogos.slice(7, 14).map((logo, index) => (
                <motion.div
                  key={`lower-${index}`}
                  className="group flex flex-col items-center p-4 gradient-card rounded-xl shadow-glow hover:shadow-glow-strong hover-luminous transition-glow border border-border/50 min-w-[120px]"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <motion.img
                    src={logo.src}
                    alt={logo.alt}
                    className="w-12 h-12 mb-2 drop-shadow-glow opacity-80"
                    animate={{
                      filter: [
                        'drop-shadow(0 0 5px #fff)',
                        'drop-shadow(0 0 20px #00ff00)',
                        'drop-shadow(0 0 5px #fff)',
                      ],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: [0.68, -0.55, 0.265, 1.55],
                      delay: index * 0.2,
                    }}
                    whileHover={{
                      filter: 'drop-shadow(0 0 15px rgba(0, 255, 0, 0.8))',
                      scale: 1.3
                    }}
                  />
                  <span className="text-xs text-muted-foreground text-center font-medium">
                    {logo.alt}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;