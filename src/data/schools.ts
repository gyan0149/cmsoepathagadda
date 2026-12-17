// School data for this website (source: HM contact list).
import type { School, SchoolBase, SchoolExtra } from "../types/school";

// The school this website belongs to; SITE_ID is also its GitHub repo and domain name.
export const SITE_ID = "cmsoepathagadda";
export const SITE_UDISE = "20030701204";

export const SCHOOL_LIST: SchoolBase[] = [
  { slNo: 5, udise: "20030701204", district: "Chatra", block: "Pathalgadda", name: "CM SoE +2 JANTA HIGH SCHOOL PATHALGADDA", classFrom: 1, classTo: 12, hmName: "Dr. Shrawan Kumar", hmPhone: "7004085656" },
];

const EXTRAS: Record<string, SchoolExtra> = {
  "20030701204": {
    village: "Pathalgadda",
    villageHi: "पत्थलगड्डा",
    totalTeachers: 41,
    bannerPhoto: "pth-school-building.jpg",
    photos: [
      { src: "pth-school-building.jpg", caption: "Our school building" },
      { src: "pth-courtyard.jpg", caption: "Students in the school courtyard", activity: true },
      { src: "pth-smart-class.jpg", caption: "Class in the smart classroom", activity: true },
      { src: "pth-primary-class.jpg", caption: "Primary class in progress", activity: true },
      { src: "pth-library.jpg", caption: "School library" },
      { src: "pth-principal-office.jpg", caption: "Principal's office with the school's trophies" },
      { src: "pth-ict-lab.jpg", caption: "ICT lab" },
      { src: "pth-ict-lab-practice.jpg", caption: "Students practise in the ICT lab", activity: true },
      { src: "pth-ict-lab-teaching.jpg", caption: "ICT instructor helps students", activity: true },
      { src: "pth-ict-class.jpg", caption: "Computer class with the ICT instructor", activity: true },
      { src: "pth-ict-lab-entrance.jpg", caption: "ICT Lab I and the Principal's room" },
      { src: "pth-tourism-lab.jpg", caption: "Tourism and Hospitality vocational lab", activity: true },
      { src: "pth-animation-corner.jpg", caption: "Animation corner" },
      { src: "pth-wall-paintings.jpg", caption: "Wall paintings of national heroes and monuments" },
      { src: "pth-science-pillars.jpg", caption: "Science pictures on the corridor pillars" },
      { src: "pth-corridor.jpg", caption: "First-floor corridor" },
      { src: "pth-office-meeting.jpg", caption: "Meeting in the school office" },
    ],
    pagePhotos: {
      principal: "pth-principal-office.jpg",
      about: "pth-school-building.jpg",
      "vision-mission": "pth-courtyard.jpg",
      teachers: "pth-smart-class.jpg",
      "management-committee": "pth-office-meeting.jpg",
      "mandatory-disclosure": "pth-school-building.jpg",
      "school-information": "pth-courtyard.jpg",
      academics: "pth-smart-class.jpg",
      houses: "pth-courtyard.jpg",
      activities: "pth-ict-lab-practice.jpg",
      holidays: "pth-wall-paintings.jpg",
      fees: "pth-corridor.jpg",
      results: "pth-principal-office.jpg",
      admissions: "pth-primary-class.jpg",
      infrastructure: "pth-school-building.jpg",
      achievements: "pth-principal-office.jpg",
      notices: "pth-science-pillars.jpg",
      gallery: "pth-courtyard.jpg",
      contact: "pth-school-building.jpg",
      alumni: "pth-courtyard.jpg",
      downloads: "pth-ict-lab.jpg",
      schemes: "pth-primary-class.jpg",
    },
    infrastructure: {
      building: { photo: "pth-school-building.jpg" },
      library: { photo: "pth-library.jpg" },
      laboratory: { photo: "pth-ict-lab.jpg" },
      "hm-room": { photo: "pth-principal-office.jpg" },
      "other-rooms": { photo: "pth-smart-class.jpg" },
    },
  },
};

export const SCHOOLS: School[] = SCHOOL_LIST.map((s) => ({ ...s, ...EXTRAS[s.udise] }));

const BY_UDISE = new Map(SCHOOLS.map((s) => [s.udise, s]));

export function getSchool(udise: string | undefined): School | undefined {
  return udise ? BY_UDISE.get(udise) : undefined;
}

// Class 0 is Balvatika (pre-primary).
export function classNameEn(n: number): string {
  return n === 0 ? "Balvatika" : `${n}`;
}

export function classNameHi(n: number): string {
  return n === 0 ? "बालवाटिका" : `${n}`;
}

export function classesLabel(s: School): string {
  return `${s.classFrom === 0 ? "Balvatika" : `Class ${s.classFrom}`} to Class ${s.classTo}`;
}

export function classesLabelHi(s: School): string {
  return `${s.classFrom === 0 ? "बालवाटिका" : `कक्षा ${s.classFrom}`} से कक्षा ${s.classTo}`;
}

export function schoolLevel(s: School): string {
  return s.classTo >= 12 ? "Senior Secondary (up to Class 12)" : "Secondary (up to Class 10)";
}

export function schoolAddress(s: School): string {
  const parts = [s.village, `Block ${s.block}`, `District ${s.district}`, "Jharkhand"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function schoolAddressHi(s: School): string {
  const parts = [s.village, `प्रखंड ${s.block}`, `ज़िला ${s.district}`, "झारखंड"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function principalLabel(s: School): string {
  return s.hmName ?? "Headmaster";
}

export function displayPhone(phone: string): string {
  return `${phone.slice(0, 5)} ${phone.slice(5)}`;
}

export function mapQuery(s: School): string {
  return s.coords ? `${s.coords.lat},${s.coords.lng}` : `${s.name}, ${s.block}, ${s.district}, Jharkhand`;
}

export function mapEmbedUrl(s: School): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(mapQuery(s))}&z=${s.coords ? 15 : 13}&output=embed`;
}

export function mapLink(s: School): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(s))}`;
}

export function imageUrl(file: string): string {
  return `${import.meta.env.BASE_URL}images/${file}`;
}
