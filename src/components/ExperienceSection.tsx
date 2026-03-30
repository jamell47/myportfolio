import { Calendar, Code, GraduationCap, Rocket } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      year: "2025 – Present",
      title: "Building Nationwide Tech Solutions",
      description: "Developing KaziLink and other innovative platforms to solve real-world problems across Kenya using modern web and mobile technologies.",
      icon: Rocket,
      color: "text-green-500",
      bgColor: "bg-green-500/10"
    },
    {
      year: "2024 – 2025", 
      title: "Campus Digital Marketplace",
      description: "Created Blue App, a comprehensive digital marketplace for university students to buy/sell notes, find tutors, and share campus events.",
      icon: Code,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      year: "2023 – 2024",
      title: "Advanced Software Engineering",
      description: "Focused on Database Management Systems II and complex software engineering projects, building enterprise-level applications.",
      icon: GraduationCap,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10"
    },
    {
      year: "2022 – 2023",
      title: "Full-Stack Development Journey",
      description: "Mastered React and Node.js while creating multiple web applications and learning modern development practices and methodologies.",
      icon: Calendar,
      color: "text-orange-500", 
      bgColor: "bg-orange-500/10"
    }
  ];

  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Experience & Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            My professional development and key milestones in software engineering
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary opacity-30"></div>
            
            <div className="space-y-8">
              {experiences.map((experience, index) => {
                const Icon = experience.icon;
                return (
                  <div 
                    key={experience.year}
                    className="relative flex items-start group animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Timeline dot */}
                    <div className={`relative z-10 w-16 h-16 ${experience.bgColor} rounded-full flex items-center justify-center group-hover:scale-110 transition-bounce shadow-glow border-2 border-primary/30`}>
                      <Icon className={`w-8 h-8 ${experience.color}`} />
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-glow blur-sm"></div>
                    </div>
                    
                    {/* Content */}
                    <div className="ml-8 flex-1 gradient-card p-6 rounded-xl shadow-glow hover:shadow-purple-glow hover-luminous transition-glow border border-border/50 reflection-light">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                        <h3 className="text-xl font-semibold text-foreground">
                          {experience.title}
                        </h3>
                        <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mt-2 sm:mt-0 shadow-cyan-glow">
                          {experience.year}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {experience.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;