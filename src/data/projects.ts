export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface ProjectCaseStudy {
  problem: string;
  built: string;
  outcome: string;
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  github?: string;
  liveDemo?: string;
  sourceNote?: string;
  screenshots?: ProjectScreenshot[];
  caseStudy: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    title: "Barangay Central",
    description:
      "A full e-government web system built as a thesis project. Streamlines barangay operations including resident management, document requests, and community services — serving real users in local government. Built with attention to security practices such as input validation and secure authentication.",
    techStack: ["PHP", "JavaScript", "Tailwind CSS", "MySQL"],
    liveDemo: "https://barangaycentral.com/public/",
    sourceNote: "Source available upon request",
    screenshots: [
      {
        src: "/projects/barangay-central/home.png",
        alt: "Barangay Central homepage with hero, services, and resident portal",
      },
      {
        src: "/projects/barangay-central/login.png",
        alt: "Barangay Central login page",
      },
    ],
    caseStudy: {
      problem:
        "Local barangay operations needed a clearer way to handle resident management, document requests, and community services without relying on fragmented paper workflows.",
      built:
        "A full e-government web system (thesis project) covering resident records, document requests, and community services, with attention to input validation and secure authentication.",
      outcome:
        "Deployed for real users in a local government unit — software people depend on day to day.",
    },
  },
  {
    title: "KARMÉ — Luxury That Lingers",
    description:
      "A full e-commerce website built for a real fragrance startup (my sister's business), currently in its early launch phase — including a product catalog, shopping cart, and brand storytelling pages.",
    techStack: ["React", "Next.js", "Tailwind CSS"],
    liveDemo: "https://karmefragrance.vercel.app/",
    screenshots: [
      {
        src: "/projects/karme/home.png",
        alt: "KARMÉ homepage hero, Luxury That Lingers",
      },
      {
        src: "/projects/karme/shop.png",
        alt: "KARMÉ shop page with Our Fragrances collection grid",
      },
    ],
    caseStudy: {
      problem:
        "A fragrance startup needed an online storefront that could present the brand, catalog products, and support shopping cart flows before public launch.",
      built:
        "A full e-commerce website with a product catalog, shopping cart, and brand storytelling pages — built for my sister's business.",
      outcome:
        "Site is live in an early launch phase and ready for the business to grow into.",
    },
  },
  {
    title: "Homelab — Self-Hosted Infrastructure",
    description:
      "Proxmox VE home server hosting a VM for Coolify (runs this portfolio in Docker) and an LXC container for AdGuard Home DNS filtering. Published through Cloudflare Tunnel without opening inbound ports. The admin dashboard is protected by Cloudflare Access, a passkey and 2FA. Remote admin access over Tailscale.",
    techStack: [
      "Proxmox VE",
      "Coolify",
      "Docker",
      "AdGuard Home",
      "Cloudflare Tunnel",
      "Cloudflare Access",
      "Tailscale",
    ],
    sourceNote: "Infrastructure — no source repo",
    screenshots: [
      {
        src: "/screenshots/homelab/proxmox-dashboard.png",
        alt: "Proxmox VE dashboard showing an AdGuard LXC container and a Coolify VM",
      },
    ],
    caseStudy: {
      problem:
        "Needed a way to self-host services at home — ad blocking for the entire network and a deployment platform for personal projects — without exposing the home network to the internet.",
      built:
        "A Proxmox VE hypervisor running a Debian 12 LXC container (AdGuard Home for DNS-level ad blocking) and an Ubuntu 26.04 LTS VM (Coolify as a self-hosted PaaS that runs this portfolio in Docker). Configured Cloudflare Tunnel for secure public access with HTTPS through Cloudflare. The Coolify admin dashboard sits behind Cloudflare Access (email one-time PIN), with a passkey and 2FA on the Coolify login. Tailscale provides remote admin access.",
      outcome:
        "My router hands out AdGuard Home as the DNS server, so every device on the home network gets ad blocking automatically, and jesspaguel.tech is live — fully self-hosted with zero port forwarding and HTTPS through Cloudflare. I also learned that a single DNS server is a single point of failure: when the server was unplugged, devices using the router's DNS lost internet, while devices with a manually set DNS kept working.",
    },
  },
];
