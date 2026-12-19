"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#07111f] text-white">

      {/* NAVIGATION BAR */}
      <nav className="sticky top-0 z-50 border-b border-yellow-500/20 bg-[#07111f]/95 px-5 py-5 backdrop-blur-md md:px-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/founder-profile.png"
              alt="SMICER Founder"
              width={48}
              height={48}
              className="h-12 w-12 rounded-full border-2 border-yellow-500 object-cover object-center"
           />

            <div>
              <h1 className="text-lg font-extrabold tracking-wide text-white md:text-2xl">
                SMICER{" "}
                <span className="text-yellow-500">AI</span>
              </h1>

              <p className="text-[10px] font-semibold tracking-[0.2em] text-gray-400 md:text-xs">
                &amp; TECHNOLOGIES
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-300 md:flex">
            <Link href="#home" className="transition hover:text-yellow-500">Home</Link>
            <Link href="#about" className="transition hover:text-yellow-500">About</Link>
            <Link href="#services" className="transition hover:text-yellow-500">Services</Link>
            <Link href="#projects" className="transition hover:text-yellow-500">Projects</Link>
            <Link href="#founder" className="transition hover:text-yellow-500">Founder</Link>
            <Link href="#contact" className="transition hover:text-yellow-500">Contact</Link>
          </div>

          <button
  onClick={() => setMenuOpen(!menuOpen)}
  className="md:hidden text-white text-2xl"
  aria-label="Toggle navigation menu"
>
  {menuOpen ? "✕" : "☰"}
</button>

<Link
  href="#contact"
  className="hidden rounded-lg bg-yellow-500 px-4 py-3 text-sm font-bold text-black transition hover:bg-yellow-400 md:inline-flex md:px-6"
>
  Get Started →
</Link>
        </div>
        {menuOpen && (
  <div className="absolute top-20 left-0 w-full bg-[#07111f] border-t border-gray-800 p-6 flex flex-col gap-5 md:hidden z-50">
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
    <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
    <a href="#founder" onClick={() => setMenuOpen(false)}>Founder</a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
  </div>
)}
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#07111f] via-[#10243a] to-[#07111f] px-4 py-16 text-center sm:px-6 sm:py-24 md:px-16 md:py-36"
      >

        {/* GOLD LIGHTING EFFECTS */}
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-yellow-500/10 blur-[120px]"></div>
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]"></div>

        <div className="relative z-10 mx-auto max-w-6xl">

          <p className="mb-8 text-sm tracking-[0.3em] text-yellow-500">
            EDUCATION • AI • TECHNOLOGY • INNOVATION
          </p>

          <h1 className="mx-auto max-w-5xl px-3 text-3xl font-bold leading-tight sm:px-4 sm:text-4xl md:text-7xl">
            EMPOWERING MINDS.
            <span className="my-3 block text-yellow-500">
              ENGINEERING INTELLIGENCE.
            </span>
            BUILDING THE FUTURE.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl px-4 text-sm leading-7 text-gray-400 sm:mt-8 sm:text-base md:text-lg md:leading-8">
            We combine education, artificial intelligence and technology
            to empower individuals, transform businesses and develop
            innovative digital solutions.
          </p>

          {/* TECHNOLOGY SHOWCASE */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">

            <div className="rounded-xl border border-yellow-500/20 bg-white/5 p-6 transition hover:border-yellow-500">
              <div className="mb-3 text-3xl">🤖</div>
              <h3 className="font-bold text-white">Artificial Intelligence</h3>
              <p className="mt-2 text-xs text-gray-400">Machine Learning & AI</p>
            </div>

            <div className="rounded-xl border border-yellow-500/20 bg-white/5 p-6 transition hover:border-yellow-500">
              <div className="mb-3 text-3xl">📊</div>
              <h3 className="font-bold text-white">Data Science</h3>
              <p className="mt-2 text-xs text-gray-400">Analytics & Insights</p>
            </div>

            <div className="rounded-xl border border-yellow-500/20 bg-white/5 p-6 transition hover:border-yellow-500">
              <div className="mb-3 text-3xl">💻</div>
              <h3 className="font-bold text-white">Software Development</h3>
              <p className="mt-2 text-xs text-gray-400">Websites & Applications</p>
            </div>

            <div className="rounded-xl border border-yellow-500/20 bg-white/5 p-6 transition hover:border-yellow-500">
              <div className="mb-3 text-3xl">🔬</div>
              <h3 className="font-bold text-white">Research & Innovation</h3>
              <p className="mt-2 text-xs text-gray-400">Building New Solutions</p>
            </div>

          </div>

          <div className="mx-auto mt-8 flex w-full max-w-md flex-col justify-center gap-4 px-4 sm:mt-10 sm:flex-row sm:max-w-none">
            <Link
              href="#services"
              className="rounded-md bg-yellow-500 px-8 py-4 font-bold text-black transition hover:bg-yellow-400"
            >
              Explore Our Services →
            </Link>

            <Link
              href="#projects"
              className="rounded-md border border-yellow-500 px-8 py-4 font-bold text-yellow-500 transition hover:bg-yellow-500 hover:text-black"
            >
              Discover Our Projects
            </Link>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="relative overflow-hidden bg-[#0c192a] px-4 py-16 sm:px-6 sm:py-20 md:px-16 md:py-28"
      >
        <div className="relative z-10 mx-auto max-w-7xl">

        <FadeIn>
          <div className="mb-16 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-500">
              About Us
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
              Where Education Meets
              <span className="block text-yellow-500">Technology & Innovation.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl px-3 text-sm leading-7 text-gray-400 sm:mt-6 sm:px-0 sm:text-base sm:leading-8">
              SMICER_AI & TECHNOLOGIES is an emerging education and technology
              brand committed to empowering minds, developing digital solutions
              and exploring the possibilities of artificial intelligence.
            </p>
            </div>
          </FadeIn>

          {/* STORY, MISSION AND VISION */}
          <FadeIn delay={0.2}>
  <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3 md:gap-7">

            <div className="rounded-2xl border border-white/10 bg-[#111f32] p-5 sm:p-6 md:p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/60">
              <div className="mb-6 text-4xl">🌍</div>
              <h3 className="mb-4 text-2xl font-bold text-white">Our Story</h3>
              <p className="text-sm leading-8 text-gray-400">
                Founded on a passion for education, data science and technology,
                SMICER_AI & TECHNOLOGIES aims to bring knowledge and innovation
                together to create opportunities and solve real-world challenges.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f32] p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/60">
              <div className="mb-6 text-4xl">🎯</div>
              <h3 className="mb-4 text-2xl font-bold text-white">Our Mission</h3>
              <p className="text-sm leading-8 text-gray-400">
                To empower individuals through quality education, practical
                technology, artificial intelligence and innovative digital
                solutions that make a meaningful difference.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111f32] p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/60">
              <div className="mb-6 text-4xl">🚀</div>
              <h3 className="mb-4 text-2xl font-bold text-white">Our Vision</h3>
              <p className="text-sm leading-8 text-gray-400">
                To grow into a recognised education and technology innovation
                brand contributing to a smarter, more connected and technologically
                advanced future.
              </p>
            </div>

            </div>
          </FadeIn>

          {/* CORE VALUES */}
          <FadeIn delay={0.4}>
            <div className="mt-16 rounded-2xl border border-yellow-500/20 bg-gradient-to-r from-[#111f32] to-[#0c192a] p-8 text-center md:p-12">
            <h3 className="mb-8 text-2xl font-bold text-white md:text-3xl">
              The Values That Drive Us
            </h3>

            <div className="flex flex-wrap justify-center gap-4">
              {["Innovation", "Excellence", "Integrity", "Creativity", "Continuous Learning"].map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-yellow-500/30 bg-yellow-500/5 px-6 py-3 text-sm font-semibold text-yellow-500"
                >
                  {value}
                </span>
              ))}
            </div>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="relative overflow-hidden bg-gradient-to-b from-[#0c192a] to-[#07111f] px-4 py-16 sm:px-6 sm:py-20 md:px-16 md:py-28"
      >

        <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-yellow-500/5 blur-[120px]"></div>

        <div className="relative z-10 mx-auto max-w-7xl">

        <FadeIn>
          <div className="mb-20 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-500">
              What We Do
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
              Our Core Services
            </h2>

            <p className="mx-auto mt-5 max-w-2xl px-3 text-sm leading-7 text-gray-400 sm:mt-6 sm:px-0 sm:text-base sm:leading-8">
              We bring together education, artificial intelligence and technology
              to create opportunities, develop skills and build innovative solutions.
            </p>
            </div>
        </FadeIn>

          {/* SERVICE CARDS */}
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-7">

            {[
              {
                number: "01",
                icon: "🎓",
                title: "Education & Tutoring",
                description: "Mathematics, Statistics, Economics, Computer Science and academic support.",
                label: "Empowering Minds"
              },
              {
                number: "02",
                icon: "🤖",
                title: "Artificial Intelligence",
                description: "Artificial Intelligence, Machine Learning and intelligent solutions.",
                label: "Engineering Intelligence"
              },
              {
                number: "03",
                icon: "💻",
                title: "Software Development",
                description: "Modern websites, web applications, databases and digital solutions.",
                label: "Building Technology"
              },
              {
                number: "04",
                icon: "📊",
                title: "Data Science & Research",
                description: "Data analytics, statistical modelling, research and innovation.",
                label: "Discovering Insights"
              }
            ].map((service) => (

              <div
                key={service.number}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111f32] p-5 sm:p-6 md:p-8 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/60 hover:shadow-xl hover:shadow-yellow-500/10"
              >

                <div className="mb-8 flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-yellow-500">
                    {service.number}
                  </span>

                  <div className="h-px w-12 bg-yellow-500/40 transition-all duration-300 group-hover:w-20 group-hover:bg-yellow-500"></div>
                </div>

                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-500/10 text-4xl transition duration-300 group-hover:scale-110 group-hover:bg-yellow-500/20">
                  {service.icon}
                </div>

                <h3 className="mb-4 text-xl font-bold leading-8 text-white transition group-hover:text-yellow-500">
                  {service.title}
                </h3>

                <p className="flex-grow text-sm leading-8 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-yellow-500">
                    {service.label}
                  </p>
                </div>

              </div>

            ))}

            </div>
          </FadeIn>
        </div>
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section
        id="projects"
        className="relative overflow-hidden bg-[#07111f] px-4 py-16 sm:px-6 sm:py-20 md:px-16 md:py-28"
      >

        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-yellow-500/5 blur-[120px]"></div>

        <div className="relative z-10 mx-auto max-w-7xl">
        <FadeIn>
          <div className="mb-20 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-500">
              Our Work
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
              Featured Projects
            </h2>

            <p className="mx-auto mt-5 max-w-2xl px-3 text-sm leading-7 text-gray-400 sm:mt-6 sm:px-0 sm:text-base sm:leading-8">
              Turning ideas into practical digital solutions through
              technology, creativity and innovation.
            </p>
          </div>
        </FadeIn>

          {/* PROJECT CARDS */}
          <FadeIn delay={0.2}>
  <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 md:gap-7 lg:grid-cols-3 lg:gap-8">

            {/* PROJECT ONE */}
            <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#111f32] p-5 sm:p-6 md:p-8 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/60 hover:shadow-xl hover:shadow-yellow-500/10">

              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-yellow-500">
                  01 / EDUCATION TECHNOLOGY
                </span>
                <span className="text-3xl">🎓</span>
              </div>

              <h3 className="mb-5 text-2xl font-bold text-white transition group-hover:text-yellow-500">
                SchoolConnect Zimbabwe
              </h3>

              <p className="flex-grow text-sm leading-8 text-gray-400">
                A digital school directory designed to connect parents
                with private schools across Zimbabwe, making school
                discovery, comparison and enquiries easier.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {["Next.js", "React", "TypeScript", "Tailwind CSS"].map((tech) => (
                  <span key={tech} className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-semibold text-yellow-500">
                  ● In Development
                </p>
              </div>
            </div>

            {/* PROJECT TWO */}
            <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#111f32] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/60 hover:shadow-xl hover:shadow-yellow-500/10">

              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-yellow-500">
                  02 / FUTURE INNOVATION
                </span>
                <span className="text-3xl">🤖</span>
              </div>

              <h3 className="mb-5 text-2xl font-bold text-white transition group-hover:text-yellow-500">
                AI & Data Science Solutions
              </h3>

              <p className="flex-grow text-sm leading-8 text-gray-400">
                Exploring artificial intelligence, machine learning,
                data analytics and intelligent systems to address
                practical real-world challenges.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {["Python", "Data Science", "Machine Learning", "AI"].map((tech) => (
                  <span key={tech} className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-semibold text-yellow-500">
                  Coming Soon →
                </p>
              </div>
            </div>

            {/* PROJECT THREE */}
            <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#111f32] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/60 hover:shadow-xl hover:shadow-yellow-500/10">

              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-yellow-500">
                  03 / DIGITAL SOLUTIONS
                </span>
                <span className="text-3xl">💻</span>
              </div>

              <h3 className="mb-5 text-2xl font-bold text-white transition group-hover:text-yellow-500">
                Web Development
              </h3>

              <p className="flex-grow text-sm leading-8 text-gray-400">
                Building modern, responsive websites and web applications
                that help individuals, organisations and businesses
                establish their digital presence.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {["Next.js", "React", "JavaScript", "Web Design"].map((tech) => (
                  <span key={tech} className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-semibold text-yellow-500">
                  Portfolio in Development →
                </p>
              </div>
            </div>

            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section id="founder" className="bg-[#0c192a] px-4 py-16 sm:px-6 sm:py-20 md:px-16 md:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-12">

        <FadeIn>
          <div>
            <p className="mb-4 font-semibold uppercase tracking-[0.3em] text-yellow-500">
              Meet the Founder
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:mb-8 sm:text-4xl md:text-5xl">
              Driven by Knowledge.
              <span className="mt-2 block text-yellow-500">
                Inspired by Innovation.
              </span>
            </h2>

            <p className="mb-5 text-sm leading-7 text-gray-300 sm:mb-6 sm:text-base sm:leading-8">
              SMICER_AI & TECHNOLOGIES was founded with a vision to connect
              education, technology and innovation to create meaningful solutions.
            </p>

            <p className="mb-10 text-base leading-8 text-gray-300">
              With interests in data science, programming, artificial intelligence
              and education, the founder is committed to continuous learning,
              developing practical solutions and empowering others through knowledge.
            </p>

            <div className="border-l-4 border-yellow-500 py-2 pl-5">
              <p className="text-lg italic leading-8 text-white">
                "The future belongs to those who learn, build and innovate."
              </p>
            </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex min-h-[350px] items-center justify-center rounded-2xl border border-yellow-500/30 bg-[#111f32] p-10">
            <div className="text-center">

              <div className="mx-auto mb-6 h-32 w-32 overflow-hidden rounded-full border-4 border-yellow-500 shadow-xl shadow-yellow-500/20">
                <Image
                  src="/founder-profile.png"
                  alt="SMICER Founder"
                  width={128}
                  height={128}
                  className="h-full w-full object-cover object-center"
               />
              </div>

              <h3 className="text-2xl font-bold text-white">
                SMICER
              </h3>

              <p className="mt-2 text-yellow-500">
                Founder & Visionary
              </p>

              <p className="mt-4 text-sm font-medium leading-7 text-yellow-500">
                   Data Science • Software Development • AI • Education
              </p>

            </div>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="bg-[#07111f] px-4 py-16 text-center sm:px-6 sm:py-20 md:px-16 md:py-24"
      >
      <FadeIn>
        <div>
        <p className="text-sm tracking-widest text-yellow-500">
          LET'S CONNECT
        </p>

        <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl md:text-5xl">
          Have an Idea? Let's Build It.
        </h2>

        <p className="mx-auto mt-5 max-w-xl px-3 text-sm leading-7 text-gray-400 sm:mt-6 sm:px-0 sm:text-base sm:leading-8">
          Whether you need academic support, website development,
          artificial intelligence solutions or data science services,
          we would love to hear from you.
        </p>
          </div>
        </FadeIn>

      <FadeIn delay={0.2}>
        <div className="mx-auto mt-8 flex w-full max-w-md flex-col justify-center gap-4 px-4 sm:mt-10 sm:max-w-none sm:flex-row"></div>
        <div className="mx-auto mt-8 flex w-full max-w-md flex-col justify-center gap-4 px-4 sm:mt-10 sm:max-w-none sm:flex-row">

          <a
            href="mailto:smicermutsveta@gmail.com"
            className="rounded-md bg-yellow-500 px-8 py-4 font-bold text-black transition hover:bg-yellow-400"
          >
            Send an Email →
          </a>

          <a
            href="https://wa.me/263788319811"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-yellow-500 px-8 py-4 font-bold text-yellow-500 transition hover:bg-yellow-500 hover:text-black"
          >
            WhatsApp Us
          </a>

        </div>
      </FadeIn>
      </section>

      {/* FOOTER SECTION */}
      <footer className="border-t border-white/10 bg-[#040b14] px-4 py-10 sm:px-6 sm:py-12 md:px-16">

        <FadeIn>
          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3">

          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold">
              SMICER<span className="text-yellow-500">_AI</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Empowering Minds. Engineering Intelligence.
              Building the Future.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 font-bold text-yellow-500">
              QUICK LINKS
            </h3>

            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <Link href="#home" className="hover:text-yellow-500">Home</Link>
              <Link href="#about" className="hover:text-yellow-500">About</Link>
              <Link href="#services" className="hover:text-yellow-500">Services</Link>
              <Link href="#projects" className="hover:text-yellow-500">Projects</Link>
              <Link href="#founder" className="hover:text-yellow-500">Founder</Link>
              <Link href="#contact" className="hover:text-yellow-500">Contact</Link>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="mb-5 font-bold text-yellow-500">
              OUR EXPERTISE
            </h3>

            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <p>Education & Tutoring</p>
              <p>Artificial Intelligence</p>
              <p>Software Development</p>
              <p>Data Science & Research</p>
            </div>
          </div>

          </div>
        </FadeIn>

        {/* COPYRIGHT */}
        <FadeIn delay={0.2}>
          <div className="mt-12 border-t border-white/10 pt-7 text-center">

          <p className="text-sm text-gray-500">
            © 2026 SMICER_AI & TECHNOLOGIES. All rights reserved.
          </p>

          <p className="mt-3 text-xs text-yellow-500">
            Empowering Minds. Engineering Intelligence. Building the Future.
          </p>

          </div>
        </FadeIn>
      </footer>

    </main>
  );
}
