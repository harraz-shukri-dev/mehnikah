import { Metadata } from "next";
import PortfolioClient from "@/components/clients/PortfolioClient";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore our collection of wedding, pre-wedding, and engagement photography stories.",
  openGraph: {
    title: "Portfolio | Mehnikah",
    description: "A visual documentation of love between two hearts.",
  },
};

const photos = [
  { 
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc", 
    width: 1080, height: 1620, 
    category: "wedding",
    title: "The Golden Hour Vow",
    description: "A sunset ceremony on the hills of Uluwatu, capturing the ethereal glow of new beginnings."
  },
  { 
    src: "https://images.unsplash.com/photo-1519741497674-611481863552", 
    width: 1080, height: 720, 
    category: "wedding",
    title: "Elegant Traditions",
    description: "Classic white wedding theme highlighting the timeless elegance of the bridal prep."
  },
  { 
    src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8", 
    width: 1080, height: 1620, 
    category: "pre-wed",
    title: "City Lights Love",
    description: "Intimate pre-wedding session amidst the bustling streets and urban glow."
  },
  { 
    src: "https://plus.unsplash.com/premium_photo-1665311554931-5f8b7dc3d7a5?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    width: 1080, height: 720, 
    category: "wedding",
    title: "Lakeside Serenity",
    description: "A quiet moment by the water, reflecting the calm and deep connection of two souls."
  },
  { 
    src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74", 
    width: 1080, height: 1620, 
    category: "engagement",
    title: "Forest Whisper",
    description: "An engagement shoot deep in the woods, where nature witnessed the promise of forever."
  },
  { 
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a", 
    width: 1080, height: 720, 
    category: "pre-wed",
    title: "Vintage Romance",
    description: "Captured with a touch of nostalgia and grainy textures for a cinematic pre-wedding feel."
  },
];

export default function PortfolioPage() {
  return <PortfolioClient photos={photos} />;
}
