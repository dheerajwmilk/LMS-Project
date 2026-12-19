// Sample instructor profiles for the demo. Companies are placeholders: swap in real bios before launch.
export type Instructor = {
  name: string;
  role: string;
  mascot: "owl" | "fox" | "rabbit" | "bear" | "cat" | "penguin";
  courseId: string;
  years: number;
  previously: string[];
  focus: string;
};

export const instructors: Instructor[] = [
  { name: "Sarah Chen", role: "Product designer", mascot: "owl", courseId: "interface-design", years: 9, previously: ["Fieldnote Studio", "Brightline"], focus: "Layout, type and design systems" },
  { name: "Alex Morgan", role: "Frontend engineer", mascot: "fox", courseId: "react-foundations", years: 11, previously: ["Stackhouse", "Parcel Labs"], focus: "React apps and component APIs" },
  { name: "Olivia Brooks", role: "Brand strategist", mascot: "rabbit", courseId: "brand-stories", years: 8, previously: ["Common Thread", "Northbound"], focus: "Brand voice and identity" },
  { name: "James Wilson", role: "Data analyst", mascot: "bear", courseId: "data-stories", years: 7, previously: ["Openfield Analytics", "Tally & Co"], focus: "Dashboards and data stories" },
  { name: "Emma Davis", role: "Design lead", mascot: "cat", courseId: "product-thinking", years: 10, previously: ["Harbor Health", "Kettle"], focus: "Research and prototyping" },
  { name: "Noah Kim", role: "Motion designer", mascot: "penguin", courseId: "motion-basics", years: 6, previously: ["Loop Studio", "Paperfox Games"], focus: "Interface motion and timing" },
];
