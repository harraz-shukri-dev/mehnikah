import { Metadata } from "next";
import PackageClient from "@/components/clients/PackageClient";

export const metadata: Metadata = {
  title: "Packages",
  description: "Invest in your memories. View our pre-wedding and wedding photography packages.",
};

const packages = [
  {
    name: "Pure",
    price: "RM 1,200",
    description: "Perfect for intimate engagement sessions.",
    features: [
      "2-3 Hours Session",
      "1 Location",
      "30 Edited Photos",
      "All Raw Photos Returned",
      "Online Gallery Access",
    ],
    highlight: false,
  },
  {
    name: "Eternal",
    price: "RM 2,800",
    description: "Our signature pre-wedding & wedding day combo.",
    features: [
      "Full Day Coverage (8-10 Hours)",
      "2 Photographers",
      "Unlimited Edited Photos",
      "Custom Photobook (20 Pages)",
      "Wooden Box with 10 Prints",
      "All Raw Photos Returned",
    ],
    highlight: true,
  },
  {
    name: "Majestic",
    price: "RM 4,500",
    description: "The complete luxury experience for your sacred day.",
    features: [
      "2 Days Coverage",
      "3 Photographers",
      "Cinematic Highlights Video",
      "Premium Album (40 Pages)",
      "Canvas Print (24x36)",
      "All High-Res Edited Photos",
    ],
    highlight: false,
  },
];

export default function PackagePage() {
  return <PackageClient packages={packages} />;
}
