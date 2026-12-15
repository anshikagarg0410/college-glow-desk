import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { BookOpen, Calculator, PlayCircle, Users } from "lucide-react";
import AnshikaImage from "@/assets/Anshika.jpg";
import KhushiImage from "@/assets/Khushi.jpg";
import "./About.css";

const teamMembers = [
  {
    name: "Anshika Garg",
    image: AnshikaImage,
    year: "2nd Year CSE",
    email: "anshika024btcse24@igdtuw.ac.in",
    linkedin: "https://www.linkedin.com/in/anshika-garg-8a9b62324/",
  },
  {
    name: "Khushi",
    image: KhushiImage,
    year: "2nd Year CSE-AI",
    email: "khushi096btcseai24@igdtuw.ac.in",
    linkedin: "https://www.linkedin.com/in/khushi-260785323/",
  },
];

const highlights = [
  {
    icon: BookOpen,
    title: "Notes and PYQs",
    text: "Easily accessible notes and previous year question papers for exam preparation.",
  },
  {
    icon: PlayCircle,
    title: "YouTube Playlists",
    text: "Curated playlists of video resources for various subjects.",
  },
  {
    icon: Calculator,
    title: "CGPA Calculator",
    text: "A handy tool to track and calculate your academic performance.",
  },
  {
    icon: Users,
    title: "Senior Guidance",
    text: "A place for students to get advice and mentorship from their seniors.",
  },
];

const About = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-fuchsia-50 via-violet-50 to-sky-100 text-violet-950 dark:bg-[#140818] dark:text-fuchsia-50">
      <div className="pointer-events-none absolute inset-0">
        <div className="about-blob absolute -left-24 top-16 h-80 w-80 rounded-full bg-fuchsia-400/50 blur-3xl dark:bg-fuchsia-500/25" />
        <div className="about-blob-alt absolute -right-16 top-32 h-96 w-96 rounded-full bg-violet-400/45 blur-3xl dark:bg-violet-500/20" />
        <div className="about-blob absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sky-300/70 blur-3xl dark:bg-sky-500/15" />
      </div>

      <Navigation />

      <div className="relative mx-auto max-w-6xl px-4 py-16">
        <header className="mb-14 text-center">
          <p className="about-kicker mb-3 inline-block text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-600 dark:text-fuchsia-300">
            IGDTUW Glow Desk
          </p>
          <h1 className="about-pop about-delay-1 mb-4 bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-500 bg-clip-text font-sans text-5xl font-extrabold tracking-tight text-transparent md:text-7xl">
            About Us
          </h1>
          <p className="about-pop about-delay-2 mx-auto max-w-2xl text-lg text-violet-800/80 dark:text-fuchsia-100/80 md:text-xl">
            Welcome to the resource hub built for IGDTUW students.
          </p>
        </header>

        <Card className="about-pop about-delay-2 mb-16 rounded-3xl border-fuchsia-100 bg-white/85 p-8 shadow-[0_24px_50px_-28px_rgba(192,38,211,0.45)] backdrop-blur-sm dark:border-fuchsia-900 dark:bg-violet-950/70 md:p-10">
          <h2 className="mb-4 text-3xl font-bold text-fuchsia-700 dark:text-fuchsia-300 md:text-4xl">
            Our Mission
          </h2>
          <p className="max-w-3xl text-lg leading-relaxed text-violet-900/80 dark:text-fuchsia-100/80">
            We are students creating a resource site for the IGDTUW community. Our goal is to make academic life easier by gathering the essentials in one place.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`about-pop rounded-2xl border border-violet-100 bg-gradient-to-br from-white to-fuchsia-50 p-5 dark:border-fuchsia-900 dark:bg-violet-950/60 about-delay-${index + 1}`}
              >
                <div
                  className="about-icon mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white dark:from-fuchsia-400 dark:to-violet-500"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1 text-lg font-semibold text-violet-950 dark:text-fuchsia-50">{item.title}</h3>
                <p className="text-sm leading-relaxed text-violet-800/75 dark:text-fuchsia-100/75">{item.text}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="about-pop about-delay-3 mb-10 text-center">
          <h2 className="text-4xl font-bold text-violet-950 dark:text-fuchsia-50 md:text-5xl">
            Meet Our Creators
          </h2>
          <p className="mt-2 text-lg text-violet-800/80 dark:text-fuchsia-100/75">
            The students behind this initiative.
          </p>
        </div>

        <div className="mx-auto mb-20 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
          {teamMembers.map((member, index) => (
            <Card
              key={member.name}
              className={`about-card about-delay-${index + 2} overflow-hidden rounded-3xl border-fuchsia-100 bg-white/90 p-8 text-center shadow-xl dark:border-fuchsia-900 dark:bg-violet-950/80`}
            >
              <Avatar className="about-avatar mx-auto mb-5 h-40 w-40 border-4 border-fuchsia-400 shadow-lg dark:border-fuchsia-500">
                <AvatarImage src={member.image} alt={member.name} className="object-cover" />
                <AvatarFallback className="bg-fuchsia-100 text-3xl font-bold text-fuchsia-700">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <h3 className="mb-1 text-2xl font-bold text-violet-950 dark:text-fuchsia-50">{member.name}</h3>
              <p className="text-sm font-medium text-fuchsia-600 dark:text-fuchsia-300">{member.year}</p>
              <p className="mt-3 break-all text-sm text-violet-800/75 dark:text-fuchsia-100/75">{member.email}</p>
              <a
                href={member.linkedin}
                className="mt-5 inline-flex rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 px-5 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:from-fuchsia-500 hover:to-violet-500"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect
              </a>
            </Card>
          ))}
        </div>

        <div className="about-cta rounded-3xl bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-500 px-6 py-16 text-center text-white shadow-2xl">
          <h2 className="mb-4 text-4xl font-extrabold md:text-5xl">Keep Learning, Keep Growing!</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/95 md:text-xl">
            We keep adding resources so every IGDTUW student has what they need in one place.
          </p>
          <Link to="/academic">
            <Button
              size="lg"
              className="about-cta-btn rounded-full !bg-white px-8 py-6 text-lg font-semibold !text-fuchsia-700 shadow-xl hover:!bg-fuchsia-50"
            >
              Explore Resources
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
