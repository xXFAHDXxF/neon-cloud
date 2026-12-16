import type {
  AccessKey,
  BlacklistEntry,
  Broadcast,
  LogEntry,
  PageId,
  Profile,
  ToastTone,
} from "@/core/types";

export interface NewKeyInput {
  durationMs: number;
  pages: string[];
  allowedLevels: string;
  deviceLimit: number;
}

export interface WorkspaceActions {
  toast: (tone: ToastTone, message: string) => void;
  navigate: (page: PageId) => void;
  generateKey: (input: NewKeyInput) => Promise<string | null>;
  generateKeysBatch: (input: NewKeyInput, count: number) => Promise<string[]>;
  updateKey: (code: string, updates: Partial<AccessKey>) => Promise<boolean>;
  deleteKey: (code: string) => Promise<boolean>;
  deleteExpiredKeys: () => Promise<number>;
  banAccount: (account: Profile, reason?: string) => Promise<boolean>;
  unbanDevice: (entry: BlacklistEntry) => Promise<boolean>;
  deleteAccount: (email: string) => Promise<boolean>;
  sendMessage: (email: string, text: string) => Promise<boolean>;
  broadcast: (text: string, tone?: Broadcast["tone"]) => Promise<boolean>;
  redeemKey: (code: string) => Promise<boolean>;
  logout: (reason?: "manual" | "inactivity") => void;
  downloadBackup: () => Promise<void>;
}

export interface WorkspaceValue {
  profile: Profile;
  accounts: Profile[];
  keys: AccessKey[];
  blacklist: BlacklistEntry[];
  logs: LogEntry[];
  activeKey: AccessKey | null;
  isAdmin: boolean;
  dataLoading: boolean;
  backendNotice: string | null;
  now: number;
  soundEnabled: boolean;
  setSoundEnabled: (value: boolean) => void;
  actions: WorkspaceActions;
}
