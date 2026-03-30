import { useState } from "react";
import { Mail, Github, Linkedin, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';

const ContactSection = () => {
  const languageLogos = [
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', alt: 'HTML5', top: '20%', left: '10%', delay: 0.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', alt: 'CSS3', top: '40%', right: '15%', delay: 1 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', alt: 'Git', top: '60%', left: '20%', delay: 1.5 },
    { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', alt: 'VS Code', top: '30%', right: '10%', delay: 2 },
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic form validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all fields",
        description: "All fields are required to send a message.",
        variant: "destructive",
      });
      return;
    }

    try {
      await emailjs.send(
        'service_dds36qn',
        'template_toe25pn',
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        '6lFKH4qbAaDEv66Cj'
      );

      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });

      // Reset form
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Failed to send message",
        description: "Please try again later or contact me directly.",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/Dennis Ochieng",
      color: "hover:text-blue-600"
    },
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/jamell47",
      color: "hover:text-gray-800"
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: "https://wa.me/254116144095",
      color: "hover:text-green-500"
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:contact@dennislasty945@gmail.com",
      color: "hover:text-red-500"
    }
  ];

  return (
    <section id="contact" className="section-padding bg-background/70 relative overflow-hidden">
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
            Let's Work Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="animate-fade-in">
            <div className="gradient-card p-8 rounded-xl shadow-glow border border-border/50 reflection-light">
              <h3 className="text-2xl font-semibold mb-6 text-foreground gradient-text">
                Send me a message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your project or idea..."
                    className="w-full min-h-32 resize-none"
                  />
                </div>
                
                <Button type="submit" variant="hero" className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="gradient-card p-8 rounded-xl border border-border/50 shadow-purple-glow">
              <h3 className="text-2xl font-semibold mb-6 text-foreground gradient-text">
                Get in touch
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Email</h4>
                  <p className="text-muted-foreground">contact@dennislasty945@gmail.com</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Location</h4>
                  <p className="text-muted-foreground">Kenya</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Follow me</h4>
                  <div className="flex gap-4">
                    {socialLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <a
                          key={link.name}
                          href={link.url}
                          target={link.name !== "Email" ? "_blank" : undefined}
                          rel={link.name !== "Email" ? "noopener noreferrer" : undefined}
                          className={`w-12 h-12 gradient-card rounded-full flex items-center justify-center text-muted-foreground transition-glow hover-luminous ${link.color} hover:shadow-glow border border-border/50 cursor-pointer`}
                          aria-label={link.name}
                        >
                          <Icon className="w-5 h-5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
                
                <div className="pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    I'm always interested in hearing about new opportunities, 
                    innovative projects, and creative collaborations. Let's build 
                    something amazing together!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;