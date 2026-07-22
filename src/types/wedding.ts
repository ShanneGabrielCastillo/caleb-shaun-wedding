export interface PersonInfo {
  fullName: string;
  firstName: string;
}

export interface VenueInfo {
  name: string;
  address: string;
  mapQuery: string;
}

export interface PaletteColor {
  name: string;
  hex: string;
}

export interface DressCodeInfo {
  title: string;
  description: string;
  palette: PaletteColor[];
  notes: string[];
}

export interface TimelineItem {
  time: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface GiftInfo {
  message: string;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  tiktok: string;
}

export interface WeddingData {
  bride: PersonInfo;
  groom: PersonInfo;
  monogram: string;
  weddingDate: string;
  displayDate: string;
  displayDay: string;
  ceremonyTime: string;
  receptionTime: string;
  ceremony: VenueInfo;
  reception: VenueInfo;
  hashtag: string;
  dressCode: DressCodeInfo;
  timeline: TimelineItem[];
  gallery: GalleryImage[];
  gift: GiftInfo;
  social: SocialLinks;
  thankYouMessage: string;
}
