"use client";

import { useEffect, useState } from "react";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { Separator } from "./components/ui/separator";
import { Download, Mail, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./components/ui/ImageWithFallback";
import { GameOfLife } from "./components/GameOfLife";
import { skills } from "./data/skills";
import { projects } from "./data/projects";
import { blogs } from "./data/blogs";
import { experiences } from "./data/experiences";
import { contacts } from "./data/contacts";

type Lang = "fr" | "en";

const T = {
  fr: {
    available: "Disponible",
    eyebrow: "Ingénieur IA & Infrastructure",
    availablePill: "Disponible pour de nouvelles opportunités",
    chat: "Envie d'échanger ?",
    projects: "Projets",
    skillsSub: "Voici la liste non exhaustive des technologies avec lesquelles j'ai travaillé.",
    fwLabel: "< FRAMEWORKS & LIBRAIRIES />",
    experience: "Expérience pro.",
    experienceSub: "Mes dernières expériences professionnelles.",
    workTogether: "Travaillons ensemble !",
    workPara: "Un projet en tête ou envie de discuter ? Je suis toujours ravi d'entrer en contact avec de nouvelles personnes et d'explorer de nouvelles opportunités.",
    contactMe: "Contactez-moi !",
    freelanceAvail: "Disponible pour des missions freelances",
  },
  en: {
    available: "Available",
    eyebrow: "AI & Infrastructure Engineer",
    availablePill: "Available for new opportunities",
    chat: "Want to chat?",
    projects: "Projects",
    skillsSub: "A non-exhaustive list of the technologies I've worked with.",
    fwLabel: "< FRAMEWORKS & LIBRARIES />",
    experience: "Experience",
    experienceSub: "My most recent professional experiences.",
    workTogether: "Let's work together!",
    workPara: "Got a project in mind or just want to talk? I'm always happy to meet new people and explore new opportunities.",
    contactMe: "Contact me!",
    freelanceAvail: "Available for freelance work",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("fr");
  const t = T[lang];
  const en = lang === "en";

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
      <div className="relative min-h-screen bg-[#101210] text-white">
        <GameOfLife />

        {/* Header */}
        <div className="relative z-10 flex justify-between items-center p-6 text-sm text-gray-400">
          <div className="flex items-center gap-1">
            <span>Lille, France</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="mono flex items-center gap-2 text-xs uppercase tracking-[0.05em]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5eb000] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#5eb000]"></span>
              </span>
              {t.available}
            </div>
            <div className="mono flex items-center gap-1.5 text-xs">
              <button
                  onClick={() => setLang("fr")}
                  className={`transition-colors duration-200 ${!en ? "text-white" : "text-gray-500 hover:text-gray-300"}`}
              >FR</button>
              <span className="text-gray-600">/</span>
              <button
                  onClick={() => setLang("en")}
                  className={`transition-colors duration-200 ${en ? "text-white" : "text-gray-500 hover:text-gray-300"}`}
              >EN</button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 w-full max-w-[92vw] md:max-w-[70vw] mx-auto px-6 pb-12">
          {/* Profile Section */}
          <p className="mono text-xs tracking-[0.28em] uppercase text-white/70 mb-5 flex items-center gap-3 before:content-[''] before:w-6 before:h-px before:bg-white/50">
            {t.eyebrow}
          </p>
          <div className="flex items-end gap-5 mb-8">
            <div className="w-26 h-32 overflow-hidden flex-shrink-0 border border-[#2A2F28]">
              <ImageWithFallback
                  src="/photoPro.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1
                  className="text-white mb-2 font-[MyFont] text-[clamp(2.9rem,9vw,5.9rem)] leading-[0.82]"
                  style={{ textShadow: "0 0 44px rgba(255,255,255,.22), 0 2px 30px rgba(0,0,0,.65)" }}
              >SIMON BANDIERA</h1>
              <a href="https://github.com/SimonBandiera" target="_blank" className="mono text-gray-400 text-sm hover:text-white transition-colors duration-300">@SimonBandiera</a>
            </div>
          </div>

          {/* About Section */}
          <div className="mb-8 space-y-4 text-gray-400 leading-relaxed">
            {en ? (
                <>
                  <p>
                    A double graduate of <span className="text-white">Epitech</span> and the <span className="text-white">University of Kent</span>, I now specialize in <span className="text-white">AI</span> and <span className="text-white">low-level</span> development.
                  </p>
                  <p>
                    During my <span className="text-white">end-of-studies internship</span> at <span className="text-white">OVHcloud</span>, I built a suite of <span className="text-white">AI agents</span> deployed in production, then automated <span className="text-white">bare-metal provisioning</span> of servers, from LLM agents down to low-level infrastructure.
                  </p>
                  <p>
                    Since 2022 I've also run many <span className="text-white">freelance</span> projects, sharpening both my technical and project-management skills.
                  </p>
                  <p>
                    I'm always looking for new <span className="text-white">challenges</span>. Right now I'm looking for missions around <span className="text-white">agentic AI</span>, <span className="text-white">low-level development</span> and <span className="text-white">infrastructure</span>.
                  </p>
                </>
            ) : (
                <>
                  <p>
                    Double diplomé d'<span className="text-white">Epitech</span> et de l'<span className="text-white">Université de Kent</span>, je suis aujourd'hui spécialisé en développement <span className="text-white">IA</span> et <span className="text-white">bas niveau</span>.
                  </p>
                  <p>
                    Lors de mon <span className="text-white">stage de fin d'études</span> chez <span className="text-white">OVHcloud</span>, j'ai construit une suite d'<span className="text-white">agents IA</span> déployés en production, puis automatisé le <span className="text-white">provisioning bare metal</span> de serveurs — de l'agentique LLM jusqu'à l'infrastructure bas niveau.
                  </p>
                  <p>
                    Depuis 2022, je réalise également de multiples projets en <span className="text-white">freelance</span>, où j'ai développé mes compétences techniques et de gestion de projet.
                  </p>
                  <p>
                    Je suis toujours à la recherche de <span className="text-white">défis</span> à relever. En ce moment je cherche des missions autour de l'<span className="text-white">agentique</span>, du <span className="text-white">développement bas niveau</span> et de l'<span className="text-white">infrastructure</span>.
                  </p>
                </>
            )}
          </div>

          {/* Availability and CV Section */}
          <div className="flex flex-wrap gap-4 mb-8">
            <a href="mailto:simon.bandiera@epitech.eu"
               className="flex items-center gap-2 px-3 py-2 bg-[#1F1F1F] border border-[#3B3B3B] rounded-lg hover:border-white/60 transition-colors duration-300">
            <span className="relative flex h-3 w-3">
                <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5eb000] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#5eb000]"></span>
            </span>
              <span className="text-sm">{t.availablePill}</span>
            </a>

            <a href="/cv.pdf" download>
              <Button variant="outline"
                      className="bg-[#1F1F1F] border-[#3B3B3B] text-gray-300 hover:bg-[#3B3B3B] hover:text-white cursor-pointer">
                <Download className="w-4 h-4 mr-2"/>
                CV
              </Button>
            </a>
          </div>

          {/* Contact Section */}
          <div className="mb-12">
            <p className="text-gray-400 text-sm mb-4">
              {t.chat}
            </p>

            <div className="flex flex-wrap gap-3">
              {contacts.map((contact) => (
                  <Button
                      key={contact.name}
                      variant="outline"
                      size="sm"
                      className="bg-[#1F1F1F] border-[#3B3B3B] text-gray-300 hover:bg-[#3B3B3B] hover:text-white"
                      asChild
                  >
                    <a href={contact.href} target="_blank" rel="noopener noreferrer">
                      <contact.icon className="w-4 h-4 mr-2"/>
                      {contact.name}
                    </a>
                  </Button>
              ))}
            </div>
          </div>

          <Separator className="mt-12 mb-4 bg-[#3B3B3B]"/>

          {/* Projects Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white mb-6 font-[MyFont] text-3xl sm:text-4xl lg:text-[4rem]">{t.projects}</h3>
              <div className="space-y-4">
                {projects.web.map((project) => (
                    <a key={project.name} href={project.github} target="_blank" rel="noopener noreferrer"
                       className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 sm:py-0 sm:pl-0 sm:pr-4 bg-[#171A16]/70 backdrop-blur-md rounded-sm hover:bg-[#171A16]/85 transition-colors duration-300 border border-[#2A2F28]">

                      {/* Project Image */}
                      <div className="w-full sm:w-48 h-32 sm:h-32 rounded-sm  sm:rounded-r-none overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                            src={project.image}
                            alt={project.name}
                            className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Project Content */}
                      <div className="flex-1 w-full sm:w-auto">
                        <div className="flex flex-wrap gap-2 mb-2 sm:mb-1">
                          <h4 className="text-white text-lg sm:text-base font-medium">{en && project.name_en ? project.name_en : project.name}</h4>
                          {project.tech && (
                              <Badge variant="secondary" className="bg-green-900/50 text-green-400 text-xs">
                                {en && project.tech_en ? project.tech_en : project.tech}
                              </Badge>
                          )}
                          {project.badge && (
                              <Badge variant="secondary" className="bg-blue-900/50 text-blue-400 text-xs">
                                ▲ {project.badge}
                              </Badge>
                          )}
                        </div>
                        <div
                            className="text-gray-400 text-sm leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: en && project.description_en ? project.description_en : project.description }}
                        />
                      </div>

                      {/* GitHub Button */}
                      <div className="self-start sm:self-center mt-2 sm:mt-0">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-400 hover:bg-[#3B3B3B] hover:text-white"
                            asChild
                        >
                        <span >
                          <ExternalLink className="w-4 h-4"/>
                        </span>
                        </Button>
                      </div>
                    </a>
                ))}
              </div>
            </div>
          </div>

          {/* Blog Section */}
          <div className="mt-12 mb-4 space-y-6">
            <div>
              <p className="text-white text-sm mb-6">Blogs</p>
            </div>
            <div className="space-y-3">
              {blogs.map((blog) => (
                  <a
                      key={blog.title}
                      href={blog.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-[#171A16]/70 backdrop-blur-md rounded-sm hover:bg-[#171A16]/85 transition-colors duration-300 cursor-pointer border border-[#2A2F28]"
                  >
                    <span className="text-gray-300">{blog.title}</span>
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </a>
              ))}
            </div>
          </div>

          <Separator className="mt-12 mb-4 bg-[#3B3B3B]"/>


          {/* Skills Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-white mb-2 font-[MyFont] text-[4rem]">Skills</h2>
              <p className="text-gray-400 text-sm mb-6">
                {t.skillsSub}
              </p>
            </div>

            {/* Languages */}
            <div>
              <h3 className="text-gray-400 text-sm mb-3">{"< LANGUAGES />"}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill) => (
                    <Badge key={skill.name} variant="secondary" className="bg-[#1F1F1F] text-gray-300 hover:bg-[#3B3B3B]">
                      <div className={`w-2 h-2 ${skill.color} rounded-full mr-2`}></div>
                      {skill.name}
                    </Badge>
                ))}
              </div>
            </div>

            {/* Frameworks */}
            <div>
              <h3 className="text-gray-400 text-sm mb-3">{t.fwLabel}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((skill) => (
                    <Badge key={skill.name} variant="secondary" className="bg-[#1F1F1F] text-gray-300 hover:bg-[#3B3B3B]">
                      <div className={`w-2 h-2 ${skill.color} rounded-full mr-2`}></div>
                      {skill.name}
                    </Badge>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div>
              <h3 className="text-gray-400 text-sm mb-3">{"< BACKEND />"}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map((skill) => (
                    <Badge key={skill.name} variant="secondary" className="bg-[#1F1F1F] text-gray-300 hover:bg-[#3B3B3B]">
                      <div className={`w-2 h-2 ${skill.color} rounded-full mr-2`}></div>
                      {skill.name}
                    </Badge>
                ))}
              </div>
            </div>


          </div>

          <Separator className="mt-12 mb-4 bg-[#3B3B3B]"/>

          {/* Work Experience Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-white mb-2 font-[MyFont] text-[4rem] leading-[0.7] mt-10 mb-10">{t.experience}</h2>
              <p className="text-gray-400 text-sm mb-6">
                {t.experienceSub}
              </p>
            </div>
            <div className="space-y-6">
              {experiences.map((exp) => (
                  <Card key={exp.company} className={`bg-[#171A16]/70 backdrop-blur-md border-[#2A2F28] p-6`}>
                    <div className="mb-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-white">{en && exp.role_en ? exp.role_en : exp.role}</h3>
                          <p className="text-gray-400">{en && exp.company_en ? exp.company_en : exp.company}</p>
                        </div>
                        <span className="text-gray-500 text-sm">{en && exp.period_en ? exp.period_en : exp.period}</span>
                      </div>
                      <p className="text-gray-300 text-sm">{en && exp.description_en ? exp.description_en : exp.description}</p>
                    </div>
                    <div className="border-l-2 border-gray-700 pl-4">
                      <p className="text-gray-400 text-sm italic mb-2"
                         dangerouslySetInnerHTML={{ __html: en && exp.testimonial_en ? exp.testimonial_en : exp.testimonial }}
                      />
                    </div>
                  </Card>
              ))}
            </div>
          </div>

          <Separator className="mt-12 mb-4 bg-[#3B3B3B]"/>


          {/* Contact Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-white font-[MyFont] text-[4rem] leading-[0.7] mt-10 mb-10">{t.workTogether}</h2>
              <p className="text-gray-400 text-sm max-w-md  mt-8 ">
                {t.workPara}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex ">
                <Button
                    size="lg"
                    className="bg-white text-black hover:bg-gray-200"
                    asChild
                >
                  <a href="mailto:simon.bandiera@epitech.eu">
                    <Mail className="w-4 h-4 mr-2"/>
                    {t.contactMe}
                  </a>
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                {contacts.map((contact, idx) => (
                    <Button
                        key={contact.name}
                        variant="outline"
                        size="sm"
                        className={`bg-[#1F1F1F] border-[#3B3B3B] text-gray-300 hover:bg-[#3B3B3B] hover:text-white ${idx === 0 ? 'hidden' : ''}`}
                        asChild
                    >
                      <a href={contact.href} target="_blank" rel="noopener noreferrer">
                        <contact.icon className="w-4 h-4 mr-2"/>
                        {contact.name}
                      </a>
                    </Button>
                ))}
              </div>

              <div className="flex items-center  gap-2 text-gray-400 text-sm">
            <span className="relative flex h-3 w-3">
                <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5eb000] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#5eb000]"></span>
            </span>
                <span>{t.freelanceAvail}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-10 pt-8 border-t border-[#3B3B3B]">
            <div className="font-[MyFont] text-[1.5rem]">
              <a href={"https://github.com/SimonBandiera/portfolio"} target="_blank"
                 className="text-red-500 mb-2 hover:text-[#FF9632] transition-colors duration-300">sbandiera.dev</a>
            </div>
          </div>
        </div>
      </div>
  );
}
