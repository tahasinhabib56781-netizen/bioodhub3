import { Donor, BloodGroup, ValidationResult } from "../types";
import { get_area_catalog, normalize_text } from "./areaMap";

export const BLOOD_GROUPS: BloodGroup[] = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

export const PHONE_RE = /^01[3-9][0-9]{8}$/;

export const DONOR_FIELDS = [
  "name",
  "blood_group",
  "phone",
  "address_present",
  "address_permanent",
  "profession",
  "last_donated",
  "age_verified",
  "weight_verified",
  "availability",
  "medical_restriction",
  "area_index",
] as const;

export function as_text(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value).trim();
}

/**
 * বাংলা অঙ্ক দিলেও ASCII 01xxxxxxxxx নম্বরে রূপান্তর করে।
 */
export function normalize_phone(value: unknown): string {
  const digitsMap: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
  };
  return as_text(value).replace(/[০-৯]/g, (char) => digitsMap[char] || char);
}

export function parse_donation_date(value: unknown): Date | null {
  const raw = as_text(value);
  if (!raw) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!match) return null;
  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10) - 1;
  const day = parseInt(match[3], 10);
  const d = new Date(year, month, day);
  if (d.getFullYear() === year && d.getMonth() === month && d.getDate() === day) {
    return d;
  }
  return null;
}

/**
 * আজ থেকে ঠিক তিন calendar মাস আগের তারিখ।
 */
export function three_months_ago(today?: Date): Date {
  const ref = today ? new Date(today) : new Date();
  let month = ref.getMonth() + 1 - 3;
  let year = ref.getFullYear();
  if (month <= 0) {
    month += 12;
    year -= 1;
  }
  const daysInTargetMonth = new Date(year, month, 0).getDate();
  const day = Math.min(ref.getDate(), daysInTargetMonth);
  return new Date(year, month - 1, day);
}

/**
 * খালি তারিখ = প্রথমবার দাতা; নইলে কমপক্ষে ৩ মাস আগে হতে হবে।
 */
export function last_donation_is_eligible(value: unknown, today?: Date): boolean {
  const raw = as_text(value);
  if (!raw) {
    return True_compatibility();
  }
  const donated_on = parse_donation_date(raw);
  if (!donated_on) {
    return false;
  }
  const threshold = three_months_ago(today);
  // Compare date only (year, month, date)
  const dVal = new Date(donated_on.getFullYear(), donated_on.getMonth(), donated_on.getDate()).getTime();
  const tVal = new Date(threshold.getFullYear(), threshold.getMonth(), threshold.getDate()).getTime();
  return dVal <= tVal;
}

function True_compatibility(): boolean {
  return true;
}

export function normalized_choice(value: unknown): string {
  return normalize_text(value).replace(/\s+/g, "");
}

/**
 * সার্চে দেখানোর পাঁচটি বাধ্যতামূলক স্বাস্থ্য-শর্ত।
 */
export function is_eligible(donor: Partial<Donor>): boolean {
  return (
    normalized_choice(donor.age_verified) === "yes" &&
    normalized_choice(donor.weight_verified) === "yes" &&
    normalized_choice(donor.availability) === "ok" &&
    normalized_choice(donor.medical_restriction) === "no" &&
    last_donation_is_eligible(donor.last_donated)
  );
}

/**
 * নিবন্ধন ও আপডেটে সম্পূর্ণ একই নিয়ম প্রয়োগ করে।
 * ফেরত দেয়: ValidationResult (valid, title, message, normalizedData)
 */
export function validate_donor(data: Donor): ValidationResult {
  const required: (keyof Donor)[] = [
    "name",
    "blood_group",
    "phone",
    "address_present",
    "address_permanent",
    "profession",
    "age_verified",
    "weight_verified",
    "availability",
    "medical_restriction",
  ];

  if (required.some((field) => !as_text(data[field]))) {
    return {
      valid: false,
      title: "তথ্য অসম্পূর্ণ",
      message: "শেষ রক্তদানের তারিখ ছাড়া বাকি সব ঘর পূরণ করা বাধ্যতামূলক।",
    };
  }

  const normalizedPhone = normalize_phone(data.phone);
  const cleanData: Donor = { ...data, phone: normalizedPhone };

  if (!BLOOD_GROUPS.includes(cleanData.blood_group as BloodGroup)) {
    return {
      valid: false,
      title: "ভুল রক্তের গ্রুপ",
      message: "সঠিক রক্তের গ্রুপ নির্বাচন করুন।",
    };
  }

  // ব্যবহারকারীর চাওয়া নির্দিষ্ট বার্তাটি ফোন বা বর্তমান ঠিকানা ভুল হলে দেখানো হয়।
  const location = get_area_catalog().find_address_location(cleanData.address_present);
  if (!PHONE_RE.test(cleanData.phone) || location === null) {
    return {
      valid: false,
      title: "যাচাই ব্যর্থ",
      message: "আপনার স্থায়ী ঠিকানা ও মোবাইল নম্বরের সমস্যা আছে, দয়া করে ঠিক করুন",
    };
  }

  const raw_date = as_text(cleanData.last_donated);
  if (raw_date) {
    const donated_on = parse_donation_date(raw_date);
    if (donated_on === null) {
      return {
        valid: false,
        title: "ভুল তারিখ",
        message: "শেষ রক্তদানের তারিখ YYYY-MM-DD ফরম্যাটে লিখুন।",
      };
    }
    const today = new Date();
    const todayDateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const donatedDateOnly = new Date(donated_on.getFullYear(), donated_on.getMonth(), donated_on.getDate()).getTime();
    if (donatedDateOnly > todayDateOnly) {
      return {
        valid: false,
        title: "ভুল তারিখ",
        message: "ভবিষ্যতের কোনো তারিখ দেওয়া যাবে না।",
      };
    }
    if (!last_donation_is_eligible(raw_date)) {
      return {
        valid: false,
        title: "রক্তদানের বিরতি",
        message: "শেষ রক্তদানের তারিখ আজ থেকে কমপক্ষে ৩ মাস আগে হতে হবে।",
      };
    }
  }

  cleanData.last_donated = raw_date;
  cleanData.area_index = location.area_index;

  return {
    valid: true,
    title: "",
    message: "",
    normalizedData: cleanData,
  };
}

// ---------------------------------------------------------------------------
// LocalStorage Persistence Service
// ---------------------------------------------------------------------------
const STORAGE_KEY = "bloodhub_donors_v1";

export const INITIAL_SAMPLE_DONORS: Donor[] = [
  {
    name: "মো: তাহাসিন হাবীব",
    blood_group: "O+",
    phone: "01716448007",
    address_present: "দক্ষিণ বুরুজ বাগান, শার্শা, যশোর",
    address_permanent: "দক্ষিণ বুরুজ বাগান, শার্শা, যশোর",
    profession: "ছাত্র ও ডেভেলপার",
    last_donated: "2024-01-15",
    age_verified: "Yes",
    weight_verified: "Yes",
    availability: "OK",
    medical_restriction: "No",
    area_index: "district:jashore upazila:jashore:sharsha",
    sync_status: "synced",
    updated_at: new Date().toISOString(),
  },
  {
    name: "কবির হোসেন",
    blood_group: "O+",
    phone: "01812345678",
    address_present: "নাভারণ বাজার, শার্শা, যশোর",
    address_permanent: "বেনাপোল, শার্শা, যশোর",
    profession: "ব্যবসায়ী",
    last_donated: "",
    age_verified: "Yes",
    weight_verified: "Yes",
    availability: "OK",
    medical_restriction: "No",
    area_index: "district:jashore upazila:jashore:sharsha",
    sync_status: "synced",
    updated_at: new Date().toISOString(),
  },
  {
    name: "তানিয়া সুলতানা",
    blood_group: "A+",
    phone: "01987654321",
    address_present: "আশুলিয়া, সাভার, ঢাকা",
    address_permanent: "ধামরাই, ঢাকা",
    profession: "শিক্ষক",
    last_donated: "2023-11-20",
    age_verified: "Yes",
    weight_verified: "Yes",
    availability: "OK",
    medical_restriction: "No",
    area_index: "district:dhaka upazila:dhaka:savar",
    sync_status: "synced",
    updated_at: new Date().toISOString(),
  },
  {
    name: "আরিফুল ইসলাম",
    blood_group: "B+",
    phone: "01799887766",
    address_present: "মিরপুর, ঢাকা",
    address_permanent: "পবা, রাজশাহী",
    profession: "প্রকৌশলী",
    last_donated: "2024-02-10",
    age_verified: "Yes",
    weight_verified: "Yes",
    availability: "OK",
    medical_restriction: "No",
    area_index: "district:dhaka upazila:dhaka:savar",
    sync_status: "synced",
    updated_at: new Date().toISOString(),
  },
  {
    name: "মাহমুদুল হাসান",
    blood_group: "AB+",
    phone: "01555443322",
    address_present: "বোয়ালখালী, চট্টগ্রাম",
    address_permanent: "পটিয়া, চট্টগ্রাম",
    profession: "ব্যাংকার",
    last_donated: "",
    age_verified: "Yes",
    weight_verified: "Yes",
    availability: "OK",
    medical_restriction: "No",
    area_index: "district:chattogram upazila:chattogram:boalkhali",
    sync_status: "synced",
    updated_at: new Date().toISOString(),
  },
  {
    name: "ফারজানা আক্তার",
    blood_group: "O-",
    phone: "01611223344",
    address_present: "শ্রীমঙ্গল, মৌলভীবাজার, সিলেট",
    address_permanent: "কমলগঞ্জ, মৌলভীবাজার",
    profession: "চিকিৎসক",
    last_donated: "2023-10-05",
    age_verified: "Yes",
    weight_verified: "Yes",
    availability: "OK",
    medical_restriction: "No",
    area_index: "district:moulvibazar upazila:moulvibazar:sreemangal",
    sync_status: "synced",
    updated_at: new Date().toISOString(),
  }
];

export function getStoredDonors(): Donor[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_DONORS));
      return INITIAL_SAMPLE_DONORS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return INITIAL_SAMPLE_DONORS;
  } catch {
    return INITIAL_SAMPLE_DONORS;
  }
}

export function saveStoredDonors(donors: Donor[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(donors));
  } catch (e) {
    console.error("Failed to save donors to localStorage", e);
  }
}

export function findDonorByPhone(phone: string): Donor | null {
  const normalized = normalize_phone(phone);
  const donors = getStoredDonors();
  return donors.find((d) => normalize_phone(d.phone) === normalized) || null;
}

export function addDonor(donor: Donor): { success: boolean; message: string } {
  const existing = findDonorByPhone(donor.phone);
  if (existing) {
    return { success: false, message: "এই মোবাইল নম্বরটি ইতিমধ্যে নিবন্ধিত আছে।" };
  }
  const donors = getStoredDonors();
  const newDonor: Donor = {
    ...donor,
    sync_status: "synced",
    updated_at: new Date().toISOString(),
  };
  donors.unshift(newDonor);
  saveStoredDonors(donors);
  return { success: true, message: "নিবন্ধন সফলভাবে সম্পন্ন হয়েছে!" };
}

export function updateDonor(originalPhone: string, updatedData: Donor): { success: boolean; message: string } {
  const donors = getStoredDonors();
  const origNorm = normalize_phone(originalPhone);
  const newNorm = normalize_phone(updatedData.phone);

  if (origNorm !== newNorm) {
    const conflict = donors.find((d) => normalize_phone(d.phone) === newNorm);
    if (conflict) {
      return { success: false, message: "এই নতুন মোবাইল নম্বরটি অন্য একটি অ্যাকাউন্টে ব্যবহৃত হচ্ছে।" };
    }
  }

  const index = donors.findIndex((d) => normalize_phone(d.phone) === origNorm);
  if (index === -1) {
    return { success: false, message: "অ্যাকাউন্টটি আর পাওয়া যাচ্ছে না; আবার তথ্য লোড করুন।" };
  }

  donors[index] = {
    ...updatedData,
    phone: newNorm,
    sync_status: "synced",
    updated_at: new Date().toISOString(),
  };
  saveStoredDonors(donors);
  return { success: true, message: "অ্যাকাউন্টের তথ্য সফলভাবে আপডেট হয়েছে!" };
}

export function searchEligibleDonors(blood_group: string, areaInput: string): {
  donors: Donor[];
  tokens: string[];
  variants: string[];
} {
  const catalog = get_area_catalog();
  const tokens = catalog.search_tokens(areaInput);
  const variants = catalog.get_search_variants(areaInput);

  if (tokens.length === 0) {
    return { donors: [], tokens, variants };
  }

  const allDonors = getStoredDonors();
  const matched = allDonors.filter((donor) => {
    if (donor.blood_group !== blood_group) {
      return false;
    }
    if (!is_eligible(donor)) {
      return false;
    }
    const donorArea = donor.area_index || "";
    return tokens.some((token) => donorArea.includes(token));
  });

  return { donors: matched, tokens, variants };
}
