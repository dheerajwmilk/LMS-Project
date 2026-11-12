import type { CSSProperties } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Play,
  Bookmark,
  ChartNoAxesCombined,
  Settings2,
  ArrowRight,
  ChevronRight,
  Search,
  Bell,
  Clock3,
  Check,
  Star,
  LogOut,
  CircleHelp,
  Menu,
  X,
  Sparkles,
  Trophy,
  Users,
  CalendarDays,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  grid: LayoutDashboard,
  book: BookOpen,
  play: Play,
  bookmark: Bookmark,
  chart: ChartNoAxesCombined,
  settings: Settings2,
  arrow: ArrowRight,
  chevron: ChevronRight,
  search: Search,
  bell: Bell,
  clock: Clock3,
  check: Check,
  star: Star,
  logout: LogOut,
  help: CircleHelp,
  menu: Menu,
  close: X,
  spark: Sparkles,
  trophy: Trophy,
  people: Users,
  calendar: CalendarDays,
  graduate: GraduationCap,
};

export function Icon({
  name,
  size = 20,
  style,
}: {
  name: string;
  size?: number;
  style?: CSSProperties;
}) {
  const Component = icons[name] ?? Sparkles;
  return (
    <Component size={size} strokeWidth={1.8} style={style} aria-hidden="true" />
  );
}
