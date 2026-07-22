import type { WeddingData } from "@/types/wedding";

export const wedding: WeddingData = {
  bride: {
    fullName: "Shaun Trisha Joy Balansag",
    firstName: "Shaun",
  },
  groom: {
    fullName: "Caleb Alicabo",
    firstName: "Caleb",
  },
  monogram: "C & S",

  weddingDate: "2026-12-12T14:00:00+08:00",
  displayDate: "December 12, 2026",
  displayDay: "Saturday",
  ceremonyTime: "2:00 PM",
  receptionTime: "5:00 PM",

  ceremony: {
    name: "San Vicente Ferrer Parish Church",
    address: "Sibulan, Negros Oriental, Philippines",
    mapQuery: "San Vicente Ferrer Parish Church Sibulan Negros Oriental",
  },
  reception: {
    name: "The Vineyard Gardens",
    address: "Dumaguete City, Negros Oriental, Philippines",
    mapQuery: "The Vineyard Gardens Dumaguete",
  },

  hashtag: "#CalebAndShaunForever",

  dressCode: {
    title: "Formal Attire",
    description:
      "We kindly invite our guests to dress in our wedding colors — soft ivory, warm beige, taupe, caramel, and deep mocha. Gentlemen: long-sleeve polo or barong with slacks. Ladies: long gown or formal dress.",
    palette: [
      { name: "Soft Ivory", hex: "#F7F2EB" },
      { name: "Warm Beige", hex: "#E7D6C3" },
      { name: "Taupe Brown", hex: "#B89B84" },
      { name: "Caramel", hex: "#B77B46" },
      { name: "Deep Mocha", hex: "#5A3A22" },
    ],
    notes: [
      "Please avoid white and champagne — reserved for the bride.",
      "Avoid denim, shorts, and casual sportswear.",
    ],
  },

  timeline: [
    { time: "1:30 PM", title: "Guest Arrival", description: "Doors open, please be seated before the bride arrives." },
    { time: "2:00 PM", title: "Ceremony", description: "Exchange of vows at San Vicente Ferrer Parish Church." },
    { time: "3:30 PM", title: "Photo Session", description: "Photos with the newlyweds at the church grounds." },
    { time: "5:00 PM", title: "Reception", description: "Cocktail hour and welcome at The Vineyard Gardens." },
    { time: "6:00 PM", title: "Dinner", description: "Plated dinner service and toasts." },
    { time: "8:00 PM", title: "First Dance", description: "The couple's first dance, followed by open floor." },
  ],

  gallery: [
    { src: "/images/gallery/photo-1.jpg", alt: "Caleb and Shaun engagement photo 1" },
    { src: "/images/gallery/photo-2.jpg", alt: "Caleb and Shaun engagement photo 2" },
    { src: "/images/gallery/photo-3.jpg", alt: "Caleb and Shaun engagement photo 3" },
    { src: "/images/gallery/photo-4.jpg", alt: "Caleb and Shaun engagement photo 4" },
    { src: "/images/gallery/photo-5.jpg", alt: "Caleb and Shaun engagement photo 5" },
    { src: "/images/gallery/photo-6.jpg", alt: "Caleb and Shaun engagement photo 6" },
  ],

  gift: {
    message:
      "With all the blessings that God poured out on us, we cannot ask for more. Your presence and prayers are all we request. But should you still believe that a gift is worth giving, monetary gifts for our future would be much appreciated.",
  },

  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },

  thankYouMessage:
    "To our beloved family and friends — thank you for your love, your prayers, and for celebrating this new chapter with us. We are endlessly grateful.",
};
