// أنواع البيانات للوصية الرقمية

export interface UserInfo {
  fullName: string;
  birthDate: string;
  phone?: string;
}

export interface Heir {
  id: string;
  name: string;
  relationship: string;
  percentage: number;
}

export interface Debt {
  id: string;
  description: string;
  amount: number;
  type: "debt" | "trust"; // دين أو أمانة
  creditor: string; // الدائن أو صاحب الأمانة
}

export interface Charity {
  id: string;
  type: "orphan" | "mosque" | "school" | "hospital" | "other";
  description: string;
  amount?: number;
}

export interface EthicalMessage {
  id: string;
  recipient: string;
  message: string;
}

export interface WasiyyaData {
  userInfo: UserInfo;
  heirs: Heir[];
  debts: Debt[];
  charities: Charity[];
  messages: EthicalMessage[];
  createdAt?: string;
  updatedAt?: string;
}

export const initialWasiyyaData: WasiyyaData = {
  userInfo: {
    fullName: "",
    birthDate: "",
    phone: "",
  },
  heirs: [],
  debts: [],
  charities: [],
  messages: [],
};

export const relationshipOptions = [
  "ابن",
  "ابنة",
  "زوج",
  "زوجة",
  "أب",
  "أم",
  "أخ",
  "أخت",
  "عم",
  "عمة",
  "خال",
  "خالة",
  "ابن أخ",
  "ابن أخت",
  "حفيد",
  "حفيدة",
  "جد",
  "جدة",
  "صديق",
  "أخرى",
];

export const charityTypeLabels: Record<Charity["type"], string> = {
  orphan: "كفالة يتيم",
  mosque: "بناء مسجد",
  school: "مدرسة",
  hospital: "مستشفى",
  other: "مشاريع خيرية أخرى",
};
