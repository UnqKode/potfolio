import React, { useState } from "react";
import ProjectTile from "./ProjectTile";
import { motion, useMotionValue, useSpring } from "framer-motion";
import VoxcImage from "../assets/Projects/voxc.png";
import ChatIoImage from "../assets/Projects/ChatIoImage.png";
import NexusTokenImage from "../assets/Projects/NexusTokenImage.png";
import App from "../assets/Projects/app.png"

const myProjects = [
  {
    id: 1,
    title: "VOXC: AI-Powered Chrome Extension",
    description:
      "A Chrome extension offering instant AI assistance through voice-driven commands and smart actions.",
    subDescription: [
      "Built with Chrome Extensions API, Web Speech API, and Gemini 2.0 Flash API.",
      "Provides real-time voice interaction, enabling summarization, translation, and contextual replies.",
      "Achieved 150+ downloads and improved user interaction speed by ~25%.",
    ],
    href: "",
    logo: "",
    image: VoxcImage,
    tags: [
      { id: 1, name: "Chrome API", path: "/assets/logos/chrome.svg" },
      { id: 2, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Web Speech API", path: "/assets/logos/microphone.svg" },
      { id: 4, name: "Gemini API", path: "/assets/logos/gemini.svg" },
    ],
  },

  {
    id: 2,
    title: "NexusPrice – Token Price Fetcher",
    description:
      "A high-performance crypto price engine providing historical and real-time token prices with fast caching.",
    subDescription: [
      "Built with Next.js, Redis caching, and Alchemy API for ultra-fast price retrieval.",
      "Implements interpolation fallback to ensure consistent results during missing data points.",
      "Processes 500+ background jobs per minute using BullMQ workers and MongoDB.",
    ],
    href: "",
    logo: "",
    image: NexusTokenImage, // replace with your file
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "Redis", path: "/assets/logos/redis.svg" },
      { id: 3, name: "BullMQ", path: "/assets/logos/bullmq.svg" },
      { id: 4, name: "Alchemy API", path: "/assets/logos/alchemy.svg" },
      { id: 5, name: "MongoDB", path: "/assets/logos/mongodb.svg" },
    ],
  },

  {
    id: 3,
    title: "Campus App",
    description:
      "A cross-platform campus application adopted by 2500+ users, offering unified, real-time campus services.",
    subDescription: [
      "Built with React Native for a fast and smooth experience on both Android and iOS.",
      "Includes 5 core modules: directory, canteen ordering, navigation, FAQs, and announcements.",
      "Modular architecture supporting offline bundles, knowledge-graph queries, and department extensions.",
    ],
    href: "",
    logo: "",
    image: App, // update with your image
    tags: [
      { id: 1, name: "React Native", path: "/assets/logos/react.svg" },
      { id: 2, name: "MongoDB", path: "/assets/logos/mongodb.svg" },
      { id: 3, name: "Express", path: "/assets/logos/express.svg" },
      { id: 4, name: "Node.js", path: "/assets/logos/nodejs.svg" },
      { id: 5, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },

  {
    id: 4,
    title: "Chat.io – Real-Time Chat Application",
    description:
      "A full-stack real-time chat platform with fast messaging, autocorrect, and scalable architecture.",
    subDescription: [
      "Built using React, Express, Socket.io, and MongoDB for reliable low-latency communication.",
      "Implemented server-side autocorrect that significantly improves message accuracy.",
      "Designed the system to scale for high concurrency and stable message delivery.",
    ],
    href: "",
    logo: "",
    image: ChatIoImage, // add correct path
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Socket.io", path: "/assets/logos/socketio.svg" },
      { id: 3, name: "Express", path: "/assets/logos/express.svg" },
      { id: 4, name: "MongoDB", path: "/assets/logos/mongodb.svg" },
      { id: 5, name: "Node.js", path: "/assets/logos/nodejs.svg" },
    ],
  },
];


function Projects() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });
  const [preview, setPreview] = useState(null);

  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };

  return (
    <section className="relative" onMouseMove={handleMouseMove}>
      <div className="bg-gradient-to-r from-black to-transparent mt-2 h-[1px] w-full overflow-hidden"></div>
      {myProjects.map((project) => (
        <ProjectTile key={project.id} {...project} setPreview={setPreview} />
      ))}
      {preview && (
        <motion.img
          className="fixed top-0 left-0 z-50 object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80"
          src={preview}
          style={{ x: springX, y: springY }}
        />
      )}
    </section>
  );
}

export default Projects;
