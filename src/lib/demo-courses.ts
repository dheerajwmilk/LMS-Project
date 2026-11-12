export type Course = {
  id: string;
  title: string;
  description: string;
  category: string;
  instructor: string;
  initials: string;
  level: string;
  duration: string;
  rating: string;
  students: string;
  color: string;
  art: 'design' | 'code' | 'brand' | 'data' | 'product' | 'motion';
  lessons: string[];
};

export const courses: Course[] = [
  { id: 'interface-design', title: 'The art of interface design', description: 'Turn good ideas into interfaces people love. Build your eye for layout, typography, and thoughtful interactions.', category: 'Design', instructor: 'Sarah Chen', initials: 'SC', level: 'Beginner', duration: '4h 20m', rating: '4.9', students: '2.4k', color: 'lavender', art: 'design', lessons: ['Welcome to the course', 'What makes a great interface?', 'Visual hierarchy & spacing', 'A type system that works', 'Color with intention', 'Designing reusable components', 'Your first responsive screen', 'Putting it all together'] },
  { id: 'react-foundations', title: 'React, from the ground up', description: 'Go from your first component to a working app. Learn React by building, experimenting, and making things your own.', category: 'Development', instructor: 'Alex Morgan', initials: 'AM', level: 'Beginner', duration: '6h 15m', rating: '4.8', students: '3.1k', color: 'blue', art: 'code', lessons: ['Meet React', 'Your first component', 'Passing data with props', 'Making things interactive', 'Forms and user input', 'Fetching your first API', 'Keeping components organized', 'Ship your mini project'] },
  { id: 'brand-stories', title: 'Build a brand that connects', description: 'Find the story behind a brand and bring it to life through a clear voice, a strong identity, and a memorable experience.', category: 'Marketing', instructor: 'Olivia Brooks', initials: 'OB', level: 'All levels', duration: '3h 45m', rating: '4.9', students: '1.8k', color: 'peach', art: 'brand', lessons: ['Beyond a logo', 'Finding your audience', 'Your brand personality', 'Writing your story', 'A visual identity toolkit', 'Bring your brand to life'] },
  { id: 'data-stories', title: 'Make sense of your data', description: 'Ask better questions, find useful patterns, and communicate a clear story with spreadsheets and visualizations.', category: 'Data', instructor: 'James Wilson', initials: 'JW', level: 'Beginner', duration: '5h 10m', rating: '4.7', students: '980', color: 'mint', art: 'data', lessons: ['Start with a question', 'Meet your dataset', 'Cleaning messy data', 'Patterns and comparisons', 'Choose the right chart', 'Build a small dashboard', 'Tell the story'] },
  { id: 'product-thinking', title: 'Think like a product designer', description: 'Explore the problem before the solution. Practice research, prioritization, and prototyping with a real-world brief.', category: 'Design', instructor: 'Emma Davis', initials: 'ED', level: 'Intermediate', duration: '4h 50m', rating: '4.9', students: '1.6k', color: 'yellow', art: 'product', lessons: ['Start with the problem', 'Talk to your users', 'Map the experience', 'Explore possible solutions', 'Prototype your idea', 'Test and iterate'] },
  { id: 'motion-basics', title: 'A little motion, a big difference', description: 'Make your interfaces feel alive. Learn the timing, easing, and movement that help users find their way.', category: 'Design', instructor: 'Noah Kim', initials: 'NK', level: 'Intermediate', duration: '2h 40m', rating: '4.8', students: '760', color: 'pink', art: 'motion', lessons: ['Motion with purpose', 'Timing and easing', 'Small interactions', 'Transitions that guide', 'Your motion toolkit'] },
];

export type DemoProfile = { name: string; email: string };
export type DemoState = { enrolled: string[]; saved: string[]; completed: Record<string, number[]>; goal: number; tasks: string[] };
export const initialDemo: DemoState = {
  enrolled: ['interface-design', 'react-foundations', 'brand-stories'],
  saved: ['product-thinking'],
  completed: { 'interface-design': [0, 1, 2], 'react-foundations': [0, 1], 'brand-stories': [0] },
  goal: 30,
  tasks: [],
};

export function courseProgress(course: Course, state: DemoState) {
  return Math.round(((state.completed[course.id]?.length ?? 0) / course.lessons.length) * 100);
}
