"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Github, Linkedin, Mail, ExternalLink, ChevronDown, Award, Briefcase, GraduationCap, Code2, Database, Wrench, MapPin } from "lucide-react"

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
]

const skills = {
  languages: ["Java", "Python", "C", "JavaScript", "HTML", "CSS"],
  databases: ["MySQL", "MongoDB"],
  frameworks: ["React", "Node.js", "Express.js", "Spring Boot"],
}

const projects = [
  {
    title: "Healthy Gut",
    description: "A comprehensive health tracking application that helps users monitor their gut health, track meals, and get personalized nutrition recommendations with secure checkout and order-tracking features.",
    image: "/project-healthygut.jpg",
    frontend: "React",
    backend: "Node.js, Express.js",
    database: "MySQL",
    tags: ["React", "Node.js", "Express.js", "MySQL"],
  },
  {
    title: "Placement Preparation Platform",
    description: "An interactive platform designed to help students prepare for campus placements with practice tests, mock interviews, and AI-based bot interview system for comprehensive preparation.",
    image: "/project-placement.jpg",
    frontend: "React",
    backend: "Node.js, Express.js",
    database: "MySQL",
    tags: ["React", "Node.js", "Express.js", "MySQL"],
  },
]

const certifications = [
  { name: "Juniper Networks Certified Associate", date: "Aug 2024" },
  { name: "Red Hat Certified Enterprise Application Developer", date: "Sep 2024" },
  { name: "Salesforce Certified AI Associate", date: "Oct 2024" },
  { name: "Oracle Cloud Infrastructure 2024 Generative AI Professional", date: "Jul 2024" },
]

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const sections = ["home", "about", "skills", "projects", "contact"]
      for (const section of [...sections].reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#home" className="group flex items-center gap-2">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[oklch(0.6_0.18_195)] via-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] flex items-center justify-center text-white font-bold text-lg transition-transform group-hover:scale-105 shadow-lg shadow-[oklch(0.6_0.18_195)]/25">
                BK
              </div>
            </a>
            <div className="hidden md:flex items-center gap-1 bg-secondary/50 backdrop-blur-sm rounded-full p-1.5">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeSection === item.href.slice(1)
                      ? "bg-gradient-to-r from-[oklch(0.6_0.18_195)] to-[oklch(0.75_0.12_170)] text-white shadow-lg"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>
            <a
              href="mailto:kondetibhargavi237@gmail.com"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[oklch(0.6_0.18_195)] via-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] text-white font-medium text-sm hover:shadow-lg hover:shadow-[oklch(0.6_0.18_195)]/30 transition-all hover:-translate-y-0.5"
            >
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
        {/* Background gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-[oklch(0.6_0.18_195)] rounded-full blur-[150px] opacity-20" />
        <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-[oklch(0.75_0.12_170)] rounded-full blur-[150px] opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[oklch(0.7_0.15_180)] rounded-full blur-[200px] opacity-10" />
        
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-32 w-full relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[oklch(0.6_0.18_195)]/10 to-[oklch(0.75_0.12_170)]/10 border border-[oklch(0.6_0.18_195)]/30">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-foreground">Available for opportunities</span>
              </div>
              
              <div className="space-y-4">
                <p className="text-lg font-medium bg-gradient-to-r from-[oklch(0.7_0.15_195)] to-[oklch(0.75_0.12_170)] bg-clip-text text-transparent">Hello, I{"'"}m</p>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-[oklch(0.7_0.15_195)] via-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] bg-clip-text text-transparent">
                    Bhargavi
                  </span>
                  <span className="block text-foreground mt-2">Kondeti</span>
                </h1>
                <p className="text-xl sm:text-2xl text-muted-foreground font-light">
                  Full Stack Developer & CS Student
                </p>
              </div>
              
              <p className="text-muted-foreground leading-relaxed text-lg max-w-lg">
                Passionate about building scalable web applications with modern technologies. 
                Currently pursuing B.Tech at KL University with expertise in React, Node.js, and cloud technologies.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[oklch(0.6_0.18_195)] via-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] text-white px-8 py-4 rounded-full font-medium text-lg hover:shadow-xl hover:shadow-[oklch(0.6_0.18_195)]/30 transition-all duration-300 hover:-translate-y-1"
                >
                  Contact Me
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 border-2 border-border px-8 py-4 rounded-full font-medium text-lg hover:border-[oklch(0.7_0.15_195)] hover:text-[oklch(0.7_0.15_195)] transition-all duration-300"
                >
                  View Work
                </a>
              </div>
              
              <div className="flex items-center gap-5 pt-4">
                <a
                  href="https://github.com/Bhargavi789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:bg-gradient-to-r hover:from-[oklch(0.6_0.18_195)] hover:to-[oklch(0.7_0.15_180)] hover:text-white transition-all duration-300"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com/in/kondeti-bhargavi-04238728b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:bg-gradient-to-r hover:from-[oklch(0.7_0.15_180)] hover:to-[oklch(0.75_0.12_170)] hover:text-white transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:kondetibhargavi237@gmail.com"
                  className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:bg-gradient-to-r hover:from-[oklch(0.6_0.18_195)] hover:to-[oklch(0.75_0.12_170)] hover:text-white transition-all duration-300"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div className="flex justify-center order-1 lg:order-2">
              <div className="relative">
                {/* Gradient ring background */}
                <div className="absolute -inset-3 bg-gradient-to-r from-[oklch(0.6_0.18_195)] via-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] rounded-full blur-md opacity-60" />
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-background shadow-2xl">
                  <Image
                    src="/profile.jpg"
                    alt="Bhargavi Kondeti"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                
                {/* Floating badges */}
                <div className="absolute -top-2 right-4 bg-card rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-border animate-bounce">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="text-sm font-medium text-foreground">Available</span>
                </div>
                <div className="absolute -bottom-2 -left-4 bg-card rounded-2xl shadow-xl px-5 py-3 border border-border">
                  <span className="text-2xl font-bold bg-gradient-to-r from-[oklch(0.6_0.18_195)] to-[oklch(0.75_0.12_170)] bg-clip-text text-transparent">9.41</span>
                  <span className="text-xs text-muted-foreground ml-1">CGPA</span>
                </div>
                <div className="absolute bottom-16 -right-6 bg-gradient-to-r from-[oklch(0.6_0.18_195)] to-[oklch(0.75_0.12_170)] rounded-2xl shadow-xl px-4 py-2 text-white text-sm font-medium">
                  Full Stack Dev
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-[oklch(0.7_0.15_195)] transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-8 h-8" />
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[oklch(0.6_0.18_195)]/5 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <p className="text-sm font-medium bg-gradient-to-r from-[oklch(0.7_0.15_195)] to-[oklch(0.75_0.12_170)] bg-clip-text text-transparent mb-3 uppercase tracking-wider">Get To Know</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">About Me</h2>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Experience Card */}
            <div className="group bg-card rounded-3xl p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-border hover:border-[oklch(0.7_0.15_195)]/50">
              <div className="w-16 h-16 bg-gradient-to-br from-[oklch(0.6_0.18_195)] to-[oklch(0.7_0.15_180)] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[oklch(0.6_0.18_195)]/25">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Experience</h3>
              <p className="text-muted-foreground">Cybersecurity Intern</p>
              <p className="text-sm text-muted-foreground">SlashMark IT Startup</p>
            </div>
            
            {/* Education Card */}
            <div className="group bg-card rounded-3xl p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-border hover:border-[oklch(0.7_0.15_195)]/50">
              <div className="w-16 h-16 bg-gradient-to-br from-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[oklch(0.7_0.15_180)]/25">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Education</h3>
              <p className="text-muted-foreground">B.Tech in CSE</p>
              <p className="text-sm text-muted-foreground">KL University (2022-2026)</p>
            </div>
            
            {/* Location Card */}
            <div className="group bg-card rounded-3xl p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-border hover:border-[oklch(0.7_0.15_195)]/50">
              <div className="w-16 h-16 bg-gradient-to-br from-[oklch(0.75_0.12_170)] to-[oklch(0.6_0.18_195)] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[oklch(0.75_0.12_170)]/25">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Location</h3>
              <p className="text-muted-foreground">Guntur, AP</p>
              <p className="text-sm text-muted-foreground">India</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed text-lg">
                I{"'"}m a passionate Computer Science student at KL University with a strong academic 
                record (CGPA: 9.41/10). I specialize in full-stack development using modern technologies
                like React, Node.js, and cloud platforms.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                During my internship at SlashMark IT Startup, I gained hands-on experience in cybersecurity, 
                working on text encryption/decryption algorithms, analyzing keylogger attacks, and conducting 
                vulnerability assessments.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                I{"'"}m certified in industry-leading technologies including Juniper Networks, Red Hat, 
                Salesforce AI, and Oracle Cloud Infrastructure, demonstrating my commitment to continuous learning.
              </p>
            </div>
            
            {/* Certifications List */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Award className="w-6 h-6 text-[oklch(0.7_0.15_195)]" />
                My Certifications
              </h3>
              {certifications.map((cert, index) => (
                <div
                  key={cert.name}
                  className="group flex items-center gap-4 p-4 bg-card rounded-2xl border border-border hover:border-[oklch(0.7_0.15_195)]/50 transition-all hover:shadow-lg"
                >
                  <div 
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-white"
                    style={{
                      background: `linear-gradient(135deg, oklch(${0.6 + index * 0.03} 0.18 ${195 - index * 8}), oklch(${0.7 + index * 0.02} 0.15 ${180 - index * 5}))`
                    }}
                  >
                    {cert.date}
                  </div>
                  <p className="text-foreground font-medium flex-1 text-sm">{cert.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium bg-gradient-to-r from-[oklch(0.7_0.15_195)] to-[oklch(0.75_0.12_170)] bg-clip-text text-transparent mb-3 uppercase tracking-wider">What I Know</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">Technical Skills</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Languages */}
            <div className="group bg-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-border hover:border-[oklch(0.7_0.15_195)]/50">
              <div className="w-14 h-14 bg-gradient-to-br from-[oklch(0.6_0.18_195)] to-[oklch(0.7_0.15_180)] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[oklch(0.6_0.18_195)]/25">
                <Code2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-6">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-secondary rounded-full text-sm font-medium text-foreground hover:bg-gradient-to-r hover:from-[oklch(0.6_0.18_195)]/20 hover:to-[oklch(0.7_0.15_180)]/20 hover:text-[oklch(0.75_0.12_180)] transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Databases */}
            <div className="group bg-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-border hover:border-[oklch(0.7_0.15_195)]/50">
              <div className="w-14 h-14 bg-gradient-to-br from-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[oklch(0.7_0.15_180)]/25">
                <Database className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-6">Databases</h3>
              <div className="flex flex-wrap gap-2">
                {skills.databases.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-secondary rounded-full text-sm font-medium text-foreground hover:bg-gradient-to-r hover:from-[oklch(0.7_0.15_180)]/20 hover:to-[oklch(0.75_0.12_170)]/20 hover:text-[oklch(0.8_0.15_320)] transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Frameworks */}
            <div className="group bg-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-border hover:border-[oklch(0.7_0.15_195)]/50">
              <div className="w-14 h-14 bg-gradient-to-br from-[oklch(0.75_0.12_170)] to-[oklch(0.6_0.18_195)] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[oklch(0.75_0.12_170)]/25">
                <Wrench className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-6">Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-secondary rounded-full text-sm font-medium text-foreground hover:bg-gradient-to-r hover:from-[oklch(0.75_0.12_170)]/20 hover:to-[oklch(0.6_0.18_195)]/20 hover:text-[oklch(0.8_0.15_340)] transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[oklch(0.7_0.15_180)]/5 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <p className="text-sm font-medium bg-gradient-to-r from-[oklch(0.7_0.15_195)] to-[oklch(0.75_0.12_170)] bg-clip-text text-transparent mb-3 uppercase tracking-wider">My Recent Work</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">Projects</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group bg-card rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-border hover:border-[oklch(0.7_0.15_195)]/50"
              >
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center text-foreground group-hover:bg-gradient-to-r group-hover:from-[oklch(0.6_0.18_195)] group-hover:to-[oklch(0.75_0.12_170)] group-hover:text-white transition-all">
                      <ExternalLink className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                
                {/* Project Info */}
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl font-bold text-foreground group-hover:bg-gradient-to-r group-hover:from-[oklch(0.7_0.15_195)] group-hover:to-[oklch(0.75_0.12_170)] group-hover:bg-clip-text group-hover:text-transparent transition-all">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-full text-xs font-medium"
                          style={{
                            background: `linear-gradient(135deg, oklch(${0.55 + tagIndex * 0.05} 0.25 ${280 + tagIndex * 20} / 0.2), oklch(${0.6 + tagIndex * 0.05} 0.2 ${300 + tagIndex * 20} / 0.2))`,
                            color: `oklch(${0.75 + tagIndex * 0.02} 0.15 ${280 + tagIndex * 20})`
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm text-muted-foreground pt-3 border-t border-border">
                      <span className="flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-[oklch(0.7_0.15_195)]" />
                        <span className="font-medium">Frontend:</span> {project.frontend}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <Wrench className="w-4 h-4 text-[oklch(0.7_0.15_180)]" />
                        <span className="font-medium">Backend:</span> {project.backend}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-[oklch(0.75_0.12_170)]" />
                        <span className="font-medium">Database:</span> {project.database}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[oklch(0.6_0.18_195)] via-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] rounded-full blur-[250px] opacity-10" />
        
        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <p className="text-sm font-medium bg-gradient-to-r from-[oklch(0.7_0.15_195)] to-[oklch(0.75_0.12_170)] bg-clip-text text-transparent mb-3 uppercase tracking-wider">Get In Touch</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">Contact Me</h2>
            <p className="text-muted-foreground mt-4 max-w-md mx-auto">
              I{"'"}m currently looking for new opportunities. Feel free to reach out if you have any questions!
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            <a
              href="mailto:kondetibhargavi237@gmail.com"
              className="group bg-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 text-center border border-border hover:border-[oklch(0.7_0.15_195)]/50"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[oklch(0.6_0.18_195)] to-[oklch(0.7_0.15_180)] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[oklch(0.6_0.18_195)]/25">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
              <p className="text-muted-foreground text-sm break-all">
                kondetibhargavi237@gmail.com
              </p>
            </a>
            
            <a
              href="https://github.com/Bhargavi789"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 text-center border border-border hover:border-[oklch(0.7_0.15_195)]/50"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[oklch(0.7_0.15_180)]/25">
                <Github className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">GitHub</h3>
              <p className="text-muted-foreground text-sm">
                github.com/Bhargavi789
              </p>
            </a>
          </div>
          
          <div className="grid sm:grid-cols-1 gap-6 max-w-md mx-auto">
            <a
              href="https://linkedin.com/in/kondeti-bhargavi-04238728b/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 text-center border border-border hover:border-[oklch(0.7_0.15_195)]/50"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[oklch(0.6_0.18_195)] to-[oklch(0.7_0.15_180)] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[oklch(0.6_0.18_195)]/25">
                <Linkedin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">LinkedIn</h3>
              <p className="text-muted-foreground text-sm">
                linkedin.com/in/kondeti-bhargavi
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © 2024 Bhargavi Kondeti. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm">
              Built with{" "}
              <span className="bg-gradient-to-r from-[oklch(0.7_0.15_195)] to-[oklch(0.75_0.12_170)] bg-clip-text text-transparent font-medium">
                Next.js
              </span>{" "}
              &{" "}
              <span className="bg-gradient-to-r from-[oklch(0.7_0.15_180)] to-[oklch(0.75_0.12_170)] bg-clip-text text-transparent font-medium">
                Tailwind CSS
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
