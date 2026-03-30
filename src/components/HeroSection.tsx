import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, Code, Cpu, Zap, Database, Globe } from "lucide-react";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const
      }
    }
  };

  const glowVariants = {
    animate: {
      boxShadow: [
        "0 0 20px hsl(250 100% 65% / 0.4)",
        "0 0 60px hsl(250 100% 65% / 0.8)",
        "0 0 20px hsl(250 100% 65% / 0.4)",
      ],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  };

  const techFeathers = [
    { icon: Code, top: '10%', left: '5%', color: 'hsl(250 100% 65%)', delay: 0 },
    { icon: Cpu, top: '20%', right: '8%', color: 'hsl(285 100% 70%)', delay: 0.2 },
    { icon: Zap, top: '30%', left: '12%', color: 'hsl(180 100% 70%)', delay: 0.4 },
    { icon: Database, top: '40%', right: '15%', color: 'hsl(330 100% 70%)', delay: 0.6 }, // red
    { icon: Globe, top: '50%', left: '20%', color: 'hsl(60 100% 70%)', delay: 0.8 }, // yellow
    { icon: Code, top: '60%', right: '10%', color: 'hsl(120 100% 70%)', delay: 1 }, // green
    { icon: Cpu, top: '70%', left: '8%', color: 'hsl(200 100% 70%)', delay: 1.2 }, // blue
    { icon: Zap, top: '15%', right: '25%', color: 'hsl(300 100% 70%)', delay: 1.4 }, // magenta
    { icon: Database, top: '35%', left: '30%', color: 'hsl(45 100% 70%)', delay: 1.6 }, // orange
    { icon: Globe, top: '55%', right: '5%', color: 'hsl(150 100% 70%)', delay: 1.8 }, // teal
    { icon: Code, top: '75%', left: '15%', color: 'hsl(270 100% 70%)', delay: 2 }, // purple
    { icon: Cpu, top: '25%', right: '30%', color: 'hsl(0 100% 70%)', delay: 2.2 }, // red
  ];

  const languageLogos = [
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', alt: 'JavaScript', top: '12%', left: '10%', delay: 0.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', alt: 'TypeScript', top: '22%', right: '12%', delay: 1 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', alt: 'React', top: '32%', left: '18%', delay: 1.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', alt: 'Python', top: '42%', right: '20%', delay: 2 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', alt: 'Node.js', top: '52%', left: '25%', delay: 2.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', alt: 'HTML5', top: '62%', right: '15%', delay: 3 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', alt: 'CSS3', top: '72%', left: '12%', delay: 3.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', alt: 'Git', top: '18%', right: '28%', delay: 4 },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center gradient-hero relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, hsl(250 100% 65% / 0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, hsl(285 100% 70% / 0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 80%, hsl(180 100% 70% / 0.2) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, hsl(250 100% 65% / 0.3) 0%, transparent 50%)"
          ]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 left-20 w-32 h-32 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-xl hidden md:block"
        animate={{
          y: [-20, 20, -20],
          x: [-10, 10, -10],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-32 right-20 w-24 h-24 rounded-full bg-gradient-to-r from-cyan-glow/30 to-primary/30 blur-xl hidden md:block"
        animate={{
          y: [20, -20, 20],
          x: [10, -10, 10],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Shiny Tech Feathers */}
      {techFeathers.map((feather, index) => {
        const Icon = feather.icon;
        return (
          <motion.div
            key={index}
            className="absolute z-0 opacity-80 hidden md:block"
            style={{
              top: feather.top,
              left: feather.left ? `${feather.left}` : 'auto',
              right: feather.right ? `${feather.right}` : 'auto',
            }}
            initial={{ opacity: 0, scale: 0.3, rotate: -180 }}
            animate={{
              y: [0, -20, 0, 10, 0],
              x: [0, 5, -5, 0],
              rotate: [-10, 10, -10, 5, -5],
              opacity: [0.6, 1, 0.8, 1, 0.6],
              scale: [0.7, 1.5, 1, 1.3, 0.7],
              boxShadow: [
                `0 0 15px ${feather.color} / 0.5`,
                `0 0 40px ${feather.color} / 1`,
                `0 0 60px ${feather.color} / 0.8`,
                `0 0 15px ${feather.color} / 0.5`,
              ],
            }}
            transition={{
              duration: 3 + index * 0.3,
              repeat: Infinity,
              ease: [0.68, -0.55, 0.265, 1.55], // elastic easing for anime-like bounce
              delay: feather.delay,
            }}
          >
            <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20 rounded-full backdrop-blur-sm border border-primary/30 shadow-lg">
              <Icon className={`w-6 h-6 drop-shadow-glow`} style={{ color: feather.color, filter: 'drop-shadow(0 0 8px currentColor)' }} />
            </div>
          </motion.div>
        );
      })}

      {/* Animated Language Logos */}
      {languageLogos.map((logo, index) => (
        <motion.img
          key={index}
          src={logo.src}
          alt={logo.alt}
          className="absolute z-0 w-12 h-12 rounded-lg shadow-lg drop-shadow-glow hidden md:block"
          style={{
            top: logo.top,
            left: logo.left ? `${logo.left}` : 'auto',
            right: logo.right ? `${logo.right}` : 'auto',
          }}
          initial={{ opacity: 0, scale: 0.5, x: -50 }}
          animate={{
            opacity: [0, 1, 0.5, 1, 0],
            scale: [0.5, 1.2, 0.8, 1.1, 0.5],
            x: [0, 20, -20, 10, 0],
            y: [0, -15, 15, -10, 0],
            rotate: [0, 5, -5, 3, 0],
            filter: [
              'drop-shadow(0 0 5px #fff)',
              'drop-shadow(0 0 20px #00ff00)',
              'drop-shadow(0 0 5px #fff)',
            ],
          }}
          transition={{
            duration: 4 + index * 0.4,
            repeat: Infinity,
            ease: [0.68, -0.55, 0.265, 1.55], // elastic for anime bounce
            delay: logo.delay,
          }}
        />
      ))}

      <div className="container mx-auto px-6 text-white relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-8xl font-bold mb-8 leading-tight"
          >
            <motion.span 
              className="inline-block gradient-text bg-gradient-to-r from-white via-primary-glow to-accent-glow bg-clip-text text-transparent"
              whileHover={{ 
                scale: 1.05,
                textShadow: "0 0 30px hsl(250 100% 65% / 0.8)"
              }}
              transition={{ duration: 0.3 }}
            >
              Dennis
            </motion.span>{" "}
            <motion.span 
              className="inline-block gradient-text bg-gradient-to-r from-accent-glow via-cyan-glow to-white bg-clip-text text-transparent"
              whileHover={{ 
                scale: 1.05,
                textShadow: "0 0 30px hsl(285 100% 70% / 0.8)"
              }}
              transition={{ duration: 0.3 }}
            >
              Ochieng
            </motion.span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-3xl mb-12 text-white/90 font-light leading-relaxed"
          >
            <motion.span
              animate={{
                textShadow: [
                  "0 0 10px hsl(250 100% 65% / 0.5)",
                  "0 0 20px hsl(250 100% 65% / 0.8)",
                  "0 0 10px hsl(250 100% 65% / 0.5)",
                ]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Software Engineer
            </motion.span>
            {" | "}
            <motion.span
              animate={{
                textShadow: [
                  "0 0 10px hsl(285 100% 70% / 0.5)",
                  "0 0 20px hsl(285 100% 70% / 0.8)", 
                  "0 0 10px hsl(285 100% 70% / 0.5)",
                ]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.3
              }}
            >
              Developer
            </motion.span>
            {" | "}
            <motion.span
              animate={{
                textShadow: [
                  "0 0 10px hsl(180 100% 70% / 0.5)",
                  "0 0 20px hsl(180 100% 70% / 0.8)",
                  "0 0 10px hsl(180 100% 70% / 0.5)",
                ]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2.6
              }}
            >
              Creator
            </motion.span>
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline-hero"
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="min-w-48 bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white hover:shadow-glow-strong reflection-light"
              >
                View My Work
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={glowVariants}
              animate="animate"
            >
              <Button
                variant="hero"
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="min-w-48 gradient-primary hover:shadow-purple-glow reflection-light"
              >
                Contact Me
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Tech Image */}
        <div className="animate-fade-in">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative group"
          >
            <div className="absolute inset-0 gradient-glow rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-glow animate-pulse-glow"></div>
            <img
              src="/tech.png.jpeg"
              alt="Tech illustration showcasing modern development"
              className="relative w-full max-w-md mx-auto rounded-2xl shadow-glow hover:shadow-glow-strong hover-luminous reflection-light"
            />
          </motion.div>
        </div>
      </div>
    </div>

      {/* Enhanced scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{
          y: [0, 10, 0],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        onClick={() => scrollToSection('about')}
        whileHover={{ scale: 1.1 }}
      >
        <motion.div 
          className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center relative overflow-hidden"
          whileHover={{
            borderColor: "hsl(250 100% 65%)",
            boxShadow: "0 0 20px hsl(250 100% 65% / 0.5)"
          }}
        >
          <motion.div 
            className="w-1.5 h-4 bg-white/70 rounded-full mt-2"
            animate={{
              y: [0, 8, 0],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
        <ArrowDown className="w-4 h-4 mx-auto mt-2 text-white/70" />
      </motion.div>
    </section>
  );
};

export default HeroSection;