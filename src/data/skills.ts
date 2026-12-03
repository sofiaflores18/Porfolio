interface Skill { name: string; href?: string }
interface Category { name: string; skills: Skill[] }
const project = (name: string, slug: string): Skill => ({ name, href: `/projects/${slug}/` });
const role = (name: string, id: string): Skill => ({ name, href: `/experience/#${id}` });
const plain = (...names: string[]): Skill[] => names.map(name => ({ name }));

export const skills: Category[] = [
  { name: "Programming", skills: [
    project("Python", "zero-shot-balancer"), project("TypeScript", "phaser-intersection-simulator"),
    ...plain("JavaScript", "C", "C++", "Java", "SQL", "R", "LaTeX"),
  ] },
  { name: "Robotics & simulation", skills: [
    project("MuJoCo", "zero-shot-balancer"), project("Domain randomization", "zero-shot-balancer"),
    project("Phaser", "phaser-intersection-simulator"), project("Policy rollouts", "zero-shot-balancer"),
    role("ROS 2", "blue-origin"), ...plain("Gymnasium", "Embedded systems"),
  ] },
  { name: "Machine learning & evaluation", skills: [
    project("PyTorch", "zero-shot-balancer"), project("Reinforcement learning", "grpo-coding-agent"),
    project("GRPO", "grpo-coding-agent"), project("CLIP & FAISS", "fast-image-search"),
    project("scikit-learn", "movielens-recommender-comparison"), project("FashionCLIP", "ai-digital-wardrobe"),
    project("Retrieval-augmented generation", "knightsource"), ...plain("TensorFlow", "CUDA", "NumPy", "OpenCV", "pandas", "Matplotlib", "Ultralytics"),
  ] },
  { name: "Web development", skills: [
    project("React", "knightsource"), project("HTML5 & CSS3", "phaser-intersection-simulator"),
    project("Tailwind CSS", "knightsource"), role("Web operations", "web-operations"), role("WordPress", "tutoring"),
    role("Next.js", "zoox"), role("FastAPI", "zoox"), project("Flask", "ai-digital-wardrobe"), ...plain("Node.js", "REST APIs"),
  ] },
  { name: "Tools & platforms", skills: [
    ...plain("Unix/Linux", "Git", "GitHub", "VS Code"), project("Google Cloud", "knightsource"),
    project("Vertex AI", "knightsource"), role("SAP", "zoox"),
  ] },
  { name: "Teaching & leadership", skills: [
    role("Workshop facilitation", "ai-at-ucf"), role("Supplemental Instruction", "teaching"),
    role("Technical tutoring", "tutoring"), role("Club operations", "ai-at-ucf"),
  ] },
];
