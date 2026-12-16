import {
  Building2,
  ChartColumn,
  Clock,
  Cookie,
  Copyright,
  CreditCard,
  Crown,
  Database,
  FileText,
  Gamepad2,
  Lock,
  Mail,
  Megaphone,
  RefreshCw,
  RotateCcw,
  Server,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  User,
  Users,
  type LucideProps,
} from "lucide-react";
import type { PolicyIconName } from "@/lib/playzone/policy-types";

const MAP: Record<PolicyIconName, React.ComponentType<LucideProps>> = {
  "file-text": FileText,
  "gamepad-2": Gamepad2,
  users: Users,
  user: User,
  crown: Crown,
  "credit-card": CreditCard,
  shield: Shield,
  copyright: Copyright,
  lock: Lock,
  database: Database,
  "shield-check": ShieldCheck,
  "share-2": Share2,
  server: Server,
  clock: Clock,
  cookie: Cookie,
  mail: Mail,
  megaphone: Megaphone,
  "rotate-ccw": RotateCcw,
  "building-2": Building2,
  settings: Settings,
  "chart-column": ChartColumn,
  "refresh-cw": RefreshCw,
};

export function PolicyIcon({
  name,
  className,
  strokeWidth = 2.2,
}: {
  name: PolicyIconName;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = MAP[name];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden />;
}