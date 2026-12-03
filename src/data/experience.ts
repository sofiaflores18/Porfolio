interface Role {
  id: string;
  role: string;
  organization: string;
  date?: string;
  kind: string;
  contributions: string[];
  links?: { title: string; href: string }[];
}

export const experience: Role[] = [
  {
    id: "zoox", role: "Software Engineering Intern", organization: "Zoox",
    date: "May – Aug 2026", kind: "Internship · Completed",
    contributions: [
      "Built an automation app for financial and IT workflows with Python, FastAPI, and React.",
      "Connected a conversational dashboard to live SAP data so procurement questions that once took days could be answered in one to two minutes.",
    ],
  },
  {
    id: "minoria-tech", role: "Software Engineering Intern", organization: "Minoria Tech",
    date: "Jan – Apr 2026", kind: "Internship",
    contributions: ["Helped build a full-stack CRM for small businesses. Developed AI workflows for invoice generation, order tracking, and business automation."],
  },
  {
    id: "ai-at-ucf", role: "President & former Workshop Director", organization: "AI@UCF",
    date: "Dec 2025 – present", kind: "Leadership",
    contributions: ["Lead the student AI organization, coordinate project teams, and plan hands-on workshops and industry events. Recruited directors and worked with division leads to set priorities and schedules."],
  },
  {
    id: "edge-research", role: "Undergraduate Researcher", organization: "University of Central Florida",
    date: "Sep 2025 – Jan 2026", kind: "AI safety & computer vision",
    contributions: ["Studied on-device inference and evaluated trusted execution environments with OP-TEE. Annotated video datasets for computer vision and video description research."],
  },
  {
    id: "blue-origin", role: "Machine Learning Engineer Intern", organization: "Blue Origin–sponsored drone team",
    date: "Jun – Sep 2025", kind: "Internship",
    contributions: ["Built a multi-object tracker with DeepSORT for an autonomous drone. Integrated CNN descriptors with flight software and developed a ROS 2 frame-centering algorithm to help the drone keep a moving subject in view."],
  },
  {
    id: "tutoring", role: "Computer Science Tutor", organization: "University of Central Florida",
    date: "Jan 2024 – May 2026", kind: "Teaching & mentoring",
    contributions: ["Led four weekly study sessions and office hours on algorithms and programming. Created review materials, supported labs, and maintained a WordPress site serving more than 400 students each semester."],
  },
  {
    id: "web-operations", role: "Web Operations", organization: "University of Central Florida",
    kind: "Campus employment",
    contributions: ["Maintain university web pages and support campus teams with accessible, reliable content and updates."],
  },
  {
    id: "simulation-research", role: "Undergraduate Researcher", organization: "University of Central Florida",
    kind: "Simulation & reinforcement learning",
    contributions: ["Built a 2D intersection simulator in Phaser to explore traffic flow and signal timing. Worked on simulation environment generation for robot control and policy evaluation."],
    links: [
      { title: "Phaser Intersection Simulator", href: "/projects/phaser-intersection-simulator/" },
      { title: "Zero Shot Balancer", href: "/projects/zero-shot-balancer/" },
    ],
  },
  {
    id: "teaching", role: "Teaching Assistant & Supplemental Instruction Leader", organization: "University of Central Florida",
    kind: "Teaching & mentoring",
    contributions: ["Supported computer science students in office hours and group review sessions. Helped students debug their programs and practice breaking down unfamiliar problems."],
  },
];
