// Facts for the homepage. Source: veon/client.json (C-013…C-018, C-020, company.contacts, socials,
// company.products_services[3]) and the saved homepage HTML. Nothing here is invented.
import type { ImageMetadata } from "astro";
import elegant from "../assets/img/house-elegant.jpg";
import comfort from "../assets/img/house-comfort.jpg";
import grand from "../assets/img/house-grand.jpg";
import grandplus from "../assets/img/house-grandplus.jpg";
import cottage from "../assets/img/house-cottage.jpg";
import royal from "../assets/img/house-royal.jpg";
import scandplus from "../assets/img/house-scandplus.jpg";
import scand from "../assets/img/house-scand.jpg";
import scanditown from "../assets/img/house-scanditown.jpg";

export const NOTE_SOON = "Розділ у розробці";

export const phones = [
  { href: "tel:+380688111392", label: "+380 68 811 13 92" },
  { href: "tel:+380668111392", label: "+380 66 811 13 92" },
] as const;
export const mainPhone = phones[0];
export const email = { href: "mailto:info@bestbud.kiev.ua", label: "info@bestbud.kiev.ua" };
export const address = {
  office: "Відділ продажу Beverly Hills Residence",
  line: "с. Крюківщина, вул. Ділова, 2",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("с. Крюківщина, вул. Ділова, 2"),
};
export const socials = [
  { href: "https://www.facebook.com/bestbudkiev", label: "Facebook" },
  { href: "https://www.youtube.com/@Best_Bud", label: "YouTube" },
] as const;

export const nav = [
  { href: "#houses", label: "Будинки", id: "houses" },
  { href: "#towns", label: "Містечка", id: "towns" },
  { href: "#build", label: "Як будуємо", id: "build" },
  { href: "#video", label: "Відео", id: "video" },
  { href: "#about", label: "Про компанію", id: "about" },
  { href: "#visit", label: "Контакти", id: "visit" },
] as const;

export type Status = "built" | "term";
export interface House {
  slug: string;
  name: string;
  area: number;            // м²
  plot?: string;           // сотки
  bedrooms?: number;
  note?: string;
  status: Status;
  term?: string;           // строк здачі за даними сайту
  price: string;           // грн/м²
  from: boolean;           // «від» є у джерелі
  promo?: string;          // акція з фото картки (C-020), умови не розкрито
  img: ImageMetadata;
  alt: string;
}

// C-015 (order as on the client's homepage), promos — C-020.
export const houses: House[] = [
  { slug: "elegant", name: "Elegant Residence", area: 132, plot: "2,88 сотки", bedrooms: 5, status: "term", term: "травень 2026", price: "43 000", from: true, promo: "30 м² у подарунок", img: elegant, alt: "Фасад Elegant Residence: білий двоповерховий будинок з балконами" },
  { slug: "comfort", name: "Comfort Residence", area: 71, status: "built", price: "43 750", from: true, promo: "Найкраща ціна + паркомісце", img: comfort, alt: "Фасад Comfort Residence: таунхаус із зеленими панелями" },
  { slug: "grand", name: "Grand Residence", area: 115, plot: "2,45 сотки", status: "term", term: "серпень 2026", price: "43 800", from: false, promo: "30 м² у подарунок", img: grand, alt: "Фасад Grand Residence: світлий будинок з панорамними вікнами" },
  { slug: "grandplus", name: "Grand Residence Plus", area: 130, status: "term", term: "серпень 2026", price: "42 500", from: false, promo: "35 м² у подарунок", img: grandplus, alt: "Фасад Grand Residence Plus: пісочна штукатурка і темні еркери" },
  { slug: "cottage", name: "Cottage Residence", area: 162, plot: "3,88 сотки", status: "built", price: "35 000", from: false, promo: "20 м² у подарунок", img: cottage, alt: "Фасад Cottage Residence: будинок з високими вікнами за кованою огорожею" },
  { slug: "royal", name: "Royal Residence", area: 125, status: "built", price: "43 900", from: false, img: royal, alt: "Фасад Royal Residence: симетричний будинок з балконами" },
  { slug: "scandplus", name: "Scandinavian Residence Plus", area: 115, status: "term", term: "серпень 2026", price: "43 800", from: false, promo: "40 м² у подарунок", img: scandplus, alt: "Фасад Scandinavian Residence Plus: гострі дахи і зелені панелі" },
  { slug: "scand", name: "Scandinavian Residence", area: 110, note: "Окремі дуплекси", status: "built", price: "42 300", from: false, promo: "2 паркомісця у подарунок", img: scand, alt: "Scandinavian Residence з висоти: білий дуплекс з двома гострими дахами" },
  { slug: "scanditown", name: "ScandiTown", area: 110, plot: "1,3 сотки", status: "term", term: "серпень 2026", price: "37 850", from: true, promo: "40 м² у подарунок", img: scanditown, alt: "Вулиця ScandiTown: ряд таунхаусів з гострими дахами" },
];

// company.products_services[3]
export const realized = [
  "Grand Residence", "Grand Residence 2", "Grand Residence 3", "Grand Residence 4",
  "NEW Cottage Residence 2", "NEW Cottage Residence 3", "NEW Cottage Residence 4",
  "Comfort Residence", "Cottage Residence", "Scandinavian Residence",
  "дуплекс на вул. Ягідна, 7", "таунхаус «Емірати» в Ірпені",
];
