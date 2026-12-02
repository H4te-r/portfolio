export type SkillLevel = "Proficient" | "Working knowledge" | "Learning";

export type SkillItem = {
  name: string;
};

export type SkillGroup = {
  category: SkillLevel;
  skills: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Proficient",
    skills: [
      { name: "JavaScript" },
      { name: "PHP" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Python" },
      { name: "Tailwind CSS" },
      { name: "MySQL" },
      { name: "Git & GitHub" },
      { name: "VS Code" },
      { name: "Figma" },
      { name: "Vercel" },
      { name: "Proxmox VE" },
      { name: "Networking" },
      { name: "Cybersecurity" },
      { name: "Linux Administration" },
      { name: "Network Security" },
    ],
  },
  {
    category: "Working knowledge",
    skills: [
      { name: "Java" },
      { name: "C#" },
      { name: "C++" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Node.js" },
      { name: "REST APIs" },
      { name: "Docker" },
      { name: "Cloudflare" },
      { name: "Virtualization & Containers" },
    ],
  },
  {
    category: "Learning",
    skills: [
      { name: "Cloud Computing" },
    ],
  },
];
