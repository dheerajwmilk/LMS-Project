import { notFound } from 'next/navigation';
import StudentApp from '@/components/student-app';

export default async function StudentPage({ params }: { params: Promise<{ screen: string[] }> }) {
  const { screen } = await params;
  const valid = (screen.length === 1 && ['login', 'dashboard', 'courses', 'my-learning', 'saved', 'profile'].includes(screen[0])) || (screen.length === 2 && screen[0] === 'courses');
  if (!valid) notFound();
  return <StudentApp/>;
}
