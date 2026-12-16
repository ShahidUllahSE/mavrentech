import {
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
  RotateCcw,
  Server,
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
};

export function PolicyIcon({
  name,
  className,
}: {
  name: PolicyIconName;
  className?: string;
}) {
  const Icon = MAP[name];
  return <Icon className={className} aria-hidden />;
}