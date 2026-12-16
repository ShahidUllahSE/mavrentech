export type PolicyIconName =
  | "file-text"
  | "gamepad-2"
  | "users"
  | "user"
  | "crown"
  | "credit-card"
  | "shield"
  | "copyright"
  | "lock"
  | "database"
  | "shield-check"
  | "share-2"
  | "server"
  | "clock"
  | "cookie"
  | "mail"
  | "megaphone"
  | "rotate-ccw"
  | "building-2"
  | "settings"
  | "chart-column"
  | "refresh-cw";

export type PolicySection = {
  id: string;
  num: number;
  title: string;
  summary: string;
  paragraphs: string[];
  /** Section 10 refund on terms — renders rich refund body when true */
  refund?: boolean;
  icon: PolicyIconName;
  iconBox: string;
  badge: string;
};

export type PolicyFeaturePill = {
  title: string;
  desc: string;
  ring: string;
  glow: string;
  bg: string;
  iconClass: string;
  icon: PolicyIconName;
};