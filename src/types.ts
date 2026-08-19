export type Language = 'uz' | 'ru';

export type PageId = 'home' | 'projects' | 'about' | 'order' | 'contact' | 'admin';

export type ProjectCategory = 'all' | 'outdoor' | 'indoor' | 'trampoline' | 'school';

export interface ColorSwatch {
  id: string;
  nameUz: string;
  nameRu: string;
  hex: string;
  category: 'primary' | 'secondary' | 'accent' | 'neutral';
}

export interface ColorPalettePreset {
  id: string;
  nameUz: string;
  nameRu: string;
  descriptionUz: string;
  descriptionRu: string;
  towerColor: string;
  slideColor: string;
  roofColor: string;
  frameColor: string;
  padColor: string;
  accentColor: string;
}

export interface ProjectItem {
  id: string;
  titleUz: string;
  titleRu: string;
  category: ProjectCategory;
  location: string;
  areaM2: number;
  capacityKids: number;
  ageRange: string;
  completionDate: string;
  descriptionUz: string;
  descriptionRu: string;
  featuresUz: string[];
  featuresRu: string[];
  imageUrl: string;
  additionalImages?: string[];
  palette: {
    primary: string;
    secondary: string;
    accent: string;
  };
  isFeatured?: boolean;
  highlightTagUz?: string;
  highlightTagRu?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  roleUz: string;
  roleRu: string;
  experienceUz: string;
  experienceRu: string;
  bioUz: string;
  bioRu: string;
  imageUrl: string;
  skills: string[];
}

export interface CustomPlaygroundOrder {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  region: string;
  projectType: 'outdoor' | 'indoor' | 'trampoline' | 'combined';
  sizeCategory: 'small' | 'medium' | 'large' | 'custom';
  customAreaM2: number;
  groundSurface: 'epdm_rubber' | 'artificial_turf' | 'soft_tiles' | 'none';
  selectedPaletteId: string;
  customColors: {
    tower: string;
    slide: string;
    roof: string;
    frame: string;
    pads: string;
  };
  additionalOptions: {
    hasShadeCanopy: boolean;
    hasSafetyFencing: boolean;
    hasLighting: boolean;
    hasBenchesAndBins: boolean;
    hasInclusiveEquipment: boolean;
  };
  estimatedBudgetUzs: number;
  notes: string;
  status: 'new' | 'reviewing' | 'in_production' | 'installed' | 'cancelled';
}

export interface ContactInquiry {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
}

export interface SafetyStandard {
  code: string;
  titleUz: string;
  titleRu: string;
  descriptionUz: string;
  descriptionRu: string;
  iconName: string;
}
