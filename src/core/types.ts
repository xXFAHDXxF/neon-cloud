export type PageId =
  | "home"
  | "accounts"
  | "generate-key"
  | "keys-list"
  | "blacklist"
  | "logs"
  | "key-input"
  | "faq"
  | "page-solve"
  | "page-test";

export type KeyStatus = "active" | "pending" | "expired";

export interface DeviceEntry {
  username: string;
  email: string;
  deviceId?: string;
  joinedAt?: number;
}

export interface Profile {
  id?: string;
  uid?: string;
  username: string;
  email: string;
  deviceId?: string;
  isOnline?: boolean;
  activeKeyCode?: string | null;
  isBanned?: boolean;
  createdAt?: number;
  lastLogin?: number;
}

export interface AccessKey {
  id?: string;
  code: string;
  pages: string[];
  deviceLimit: number;
  devicesUsed: DeviceEntry[];
  durationMs: number;
  claimedAt: number | null;
  expiry: number | null;
  createdAt: number;
  allowedLevels: string;
  createdBy?: string;
}

export interface LogEntry {
  id: string;
  action: string;
  details: string;
  by: string;
  timestamp: number;
}

export interface BlacklistEntry {
  id: string;
  email: string;
  username: string;
  bannedAt: number;
  deviceId?: string;
}

export interface Broadcast {
  text: string;
  timestamp: number;
  tone?: "info" | "warning" | "success";
}

export interface InboxMessage {
  text: string;
  timestamp: number;
  from?: string;
}

export interface KeyDraft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  deviceLimit: number;
  pages: string[];
  allowedLevels: string;
  label?: string;
}

export interface SessionNotice {
  kind: "success" | "error" | "info" | "warning";
  title: string;
  message: string;
}

export type ToastTone = "success" | "error" | "info";
