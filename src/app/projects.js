import smMotors from "../public/asserts/SM-.jpeg";
import bucksy from "../public/asserts/bucksy.jpg";
import thinkEdge from "../public/asserts/think-edge.png";
import studentOs from "../public/asserts/studentos-live.png";

export const projects = [
  {
    id: "student-os",
    title: "StudentOS",
    type: "Full stack web app",
    description:
      "One place for students to manage productivity, wellness and money, with suggestions from Gemini AI.",
    features: ["Mood tracking", "Finance management", "AI assistance", "Personal dashboard"],
    builtWith: ["Next.js", "React", "MongoDB", "Gemini AI", "Tailwind CSS"],
    href: "https://student-os-ten-rho.vercel.app",
    link: "Visit live site",
    image: studentOs,
  },
  {
    id: "sm-motors",
    title: "SM Motors",
    type: "Web app",
    description:
      "An online store for vehicle spare parts, with search, customer accounts and user feedback.",
    features: ["Parts catalogue", "Search", "Sign-in", "User feedback"],
    builtWith: ["Next.js", "Tailwind CSS", "MongoDB"],
    href: "https://github.com/mirshadahamed/SM-Motors",
    link: "View code",
    image: smMotors,
  },
  {
    id: "bucksy",
    title: "Bucksy",
    type: "Android app",
    description:
      "A personal finance tracker that turns everyday spending into budgets and useful insights.",
    features: ["Expense tracking", "Budgeting", "Notifications"],
    builtWith: ["Kotlin", "Java", "SQLite"],
    href: "https://github.com/mirshadahamed/Bucksy",
    link: "View code",
    image: bucksy,
  },
  {
    id: "think-edge",
    title: "ThinkEdge",
    type: "Web app",
    description:
      "An e-learning platform for managing courses, learners, instructors and their progress.",
    features: ["Course management", "Enrolment and progress", "Learning analytics"],
    builtWith: ["React", "Express", "MongoDB", "Node.js"],
    href: "https://github.com/mirshadahamed/ThinkEdge",
    link: "View code",
    image: thinkEdge,
  },
];
