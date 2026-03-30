import { motion } from "framer-motion";

const AboutSection = () => {
  const languageLogos = [
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', alt: 'JavaScript', top: '20%', left: '5%', delay: 0.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', alt: 'Flutter', top: '40%', right: '10%', delay: 1 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', alt: 'React', top: '60%', left: '15%', delay: 1.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', alt: 'Python', top: '30%', right: '5%', delay: 2 },
  ];

  return (
    <section id="about" className="section-padding bg-background/50 text-white relative overflow-hidden">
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
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="relative group">
              <div className="absolute inset-0 gradient-glow rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-glow animate-pulse-glow"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-accent/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-glow"></div>
              <img
                src="/portfolio.jpg"
                alt="Dennis Ochieng - Software Engineer"
                className="relative w-full max-w-md mx-auto rounded-2xl shadow-glow hover:shadow-glow-strong hover-luminous reflection-light"
                style={{
                  filter: 'brightness(1.1) contrast(1.1) saturate(1.2) hue-rotate(5deg) blur(0.5px)',
                  imageRendering: 'auto'
                }}
              />
            </div>
          </div>
          
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              About Me
            </h2>
            <div className="space-y-4 text-lg text-white/90 leading-relaxed">
              <p>
                I'm <span className="text-white font-semibold">Dennis Ochieng</span>, a passionate software engineer and developer from Kenya. I specialize in building modern web applications, digital platforms, and solutions that solve real-world problems.
              </p>
              <p>
                Beyond coding, I'm deeply interested in technology, music, and creative storytelling. My goal is to merge innovation and creativity to make an impact in both tech and art.
              </p>
              <p>
                I believe in writing clean, efficient code and creating user experiences that not only look beautiful but also solve meaningful problems for people and communities.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Problem Solving', 'Innovation', 'Clean Code', 'User Experience'].map((trait) => (
                <span
                  key={trait}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-smooth"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;