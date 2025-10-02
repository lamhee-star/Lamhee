import { notFound } from "next/navigation"
import WatchDetails from "@/components/watch-details"

const allWatchData = {
  // Aura Collection
  "aura-black-watch": {
    id: "aura-black-watch",
    name: "AURA BLACK WATCH",
    model: "CH-3715R-BK",
    image: "/images/aura-watch.png",
    price: 1500.0,
    limitedTo: "50 PIECES",
    strap: "Louisiana Alligator Leather, Hand-Sewn",
    clasp: "Folding Clasp",
    strapSize: "M 17 - 20 CM",
    colorScheme: "dark-aura",
  },

  // Classic Collection - Patek Philippe Strap
  "patek-philippe-nautilus-brown": {
    id: "patek-philippe-nautilus-brown",
    model: "PP-5711/1R-001",
    name: "PATEK PHILIPPE NAUTILUS BROWN",
    image: "/images/patek.png",
    limited: "EXCLUSIVE",
    price: 3950.0,
    strap: "Brown Alligator Leather",
    clasp: "Folding Clasp",
    strapSize: "L 19.5 - 23.0 CM",
  },
  "patek-philippe-nautilus-gold": {
    id: "patek-philippe-nautilus-gold",
    model: "PP-5711/1A-010",
    name: "PATEK PHILIPPE NAUTILUS GOLD",
    image: "/images/ppyellow.png",
    limited: "EXCLUSIVE",
    price: 3950.0,
    strap: "Brown Alligator Leather",
    clasp: "Folding Clasp",
    strapSize: "L 19.5 - 23.0 CM",
  },
  "patek-philippe-blue-strap": {
    id: "patek-philippe-blue-strap",
    model: "PP-5711/1A-014",
    name: "PATEK PHILIPPE NAUTILUS BLUE STRAP",
    image: "/images/patek-philippe-steel-blue.png",
    limited: "50 PIECES",
    price: 3950.0,
    strap: "Black Alligator Leather",
    clasp: "Folding Clasp",
    strapSize: "L 19.5 - 23.0 CM",
  },
  "patek-philippe-nautilus-black-strap": {
    id: "patek-philippe-nautilus-black-strap",
    model: "PP-5711/1A-015",
    name: "PATEK PHILIPPE NAUTILUS BLACK STRAP",
    image: "/images/patek-black-strap.png",
    limited: "EXCLUSIVE",
    price: 3950.0,
    strap: "Black Alligator Leather",
    clasp: "Folding Clasp",
    strapSize: "L 19.5 - 23.0 CM",
  },

  // Classic Collection - Patek Philippe Chain
  "patek-philippe-nautilus-chain-gold": {
    id: "patek-philippe-nautilus-chain-gold",
    model: "PP-5711/1A-014",
    name: "PATEK PHILIPPE NAUTILUS CHAIN GOLD",
    image: "/images/pp-blue-chain-min.png",
    limited: "EXCLUSIVE",
    price: 3450.0,
    strap: "Steel Chain Bracelet",
    clasp: "Folding Clasp",
    strapSize: "Adjustable",
  },
  "patek-philippe-nautilus-chain-steel": {
    id: "patek-philippe-nautilus-chain-steel",
    model: "PP-5711/1A-010",
    name: "PATEK PHILIPPE NAUTILUS CHAIN STEEL",
    image: "/images/pp-black-min.png",
    limited: "EXCLUSIVE",
    price: 3450.0,
    strap: "Steel Chain Bracelet",
    clasp: "Folding Clasp",
    strapSize: "Adjustable",
  },
  "patek-philippe-nautilus-chain-rose-gold": {
    id: "patek-philippe-nautilus-chain-rose-gold",
    model: "PP-5711/1R-014",
    name: "PATEK PHILIPPE NAUTILUS CHAIN ROSE GOLD",
    image: "/images/patek-philippe-nautilus.png",
    limited: "EXCLUSIVE",
    price: 3450.0,
    strap: "Rose Gold Chain Bracelet",
    clasp: "Folding Clasp",
    strapSize: "Adjustable",
  },

  // Classic Collection - Rolex
  "rolex-submariner-black": {
    id: "rolex-submariner-black",
    model: "RLX-116610LN",
    name: "ROLEX SUBMARINER BLACK",
    image: "/images/classic-watch.png",
    limited: "EXCLUSIVE",
    price: 4450.0,
    strap: "Oyster Steel Bracelet",
    clasp: "Oysterlock Safety Clasp",
    strapSize: "Adjustable",
  },
  "rolex-datejust-diamond": {
    id: "rolex-datejust-diamond",
    model: "RLX-126334",
    name: "ROLEX DATEJUST DIAMOND",
    image: "/images/rolex-black-diamond-min.png",
    limited: "EXCLUSIVE",
    price: 4450.0,
    strap: "Jubilee Steel Bracelet",
    clasp: "Oysterlock Safety Clasp",
    strapSize: "Adjustable",
  },

  // Classic Collection - Hublot
  "hublot-spirit-big-bang-chronograph": {
    id: "hublot-spirit-big-bang-chronograph",
    model: "HUB-601.OX.0183.LR",
    name: "HUBLOT SPIRIT OF BIG BANG CHRONOGRAPH",
    image: "/images/hublot-spirit-chronograph.png",
    limited: "EXCLUSIVE",
    price: 5000.0,
    strap: "Black Alligator Leather",
    clasp: "Deployant Buckle",
    strapSize: "L 19.5 - 23.0 CM",
  },

  // Classic Collection - Maklon
  "maklon-digital-futura": {
    id: "maklon-digital-futura",
    model: "MKL-001-DIG",
    name: "MAKLON DIGITAL FUTURA",
    image: "/images/maklon-digital-watch-new.png",
    limited: "EXCLUSIVE",
    price: 3850.0,
    strap: "Stainless Steel Bracelet",
    clasp: "Folding Clasp",
    strapSize: "Adjustable",
  },

  // Iced Collection
  "iced-diamond-chronograph": {
    id: "iced-diamond-chronograph",
    model: "CH-ICED-001-DIA",
    name: "ICED DIAMOND CHRONOGRAPH",
    image: "/images/ICED-min.png",
    limited: "25 PIECES",
    price: 5000.0,
    strap: "White Alligator Leather",
    clasp: "Folding Clasp",
    strapSize: "L 19.5 - 23.0 CM",
  },
  "iced-franck-muller-gold-blue": {
    id: "iced-franck-muller-gold-blue",
    model: "FM-ICED-GOLD-BLUE",
    name: "FRANCK MULLER ICED GOLD BLUE",
    image: "/images/Iced1-min.png",
    limited: "10 PIECES",
    price: 5000.0,
    strap: "Blue Alligator Leather",
    clasp: "Folding Clasp",
    strapSize: "L 19.5 - 23.0 CM",
  },
  "iced-franck-muller-rose-gold": {
    id: "iced-franck-muller-rose-gold",
    model: "FM-ICED-ROSE-GOLD",
    name: "FRANCK MULLER ICED YACHTING ROSE GOLD",
    image: "/images/Iced2-min.png",
    limited: "15 PIECES",
    price: 5000.0,
    strap: "Black Alligator Leather",
    clasp: "Folding Clasp",
    strapSize: "L 19.5 - 23.0 CM",
  },
  "iced-franck-muller-yachting-gold": {
    id: "iced-franck-muller-yachting-gold",
    model: "FM-ICED-YACHT-GOLD",
    name: "FRANCK MULLER ICED YACHTING GOLD",
    image: "/images/iced3-min.png",
    limited: "10 PIECES",
    price: 5000.0,
    strap: "Black Alligator Leather",
    clasp: "Folding Clasp",
    strapSize: "L 19.5 - 23.0 CM",
  },
  "iced-franck-muller-rose-gold-compass": {
    id: "iced-franck-muller-rose-gold-compass",
    model: "FM-ICED-ROSE-GOLD-COMPASS",
    name: "FRANCK MULLER ICED YACHTING ROSE GOLD COMPASS",
    image: "/images/iced4-min.png",
    limited: "12 PIECES",
    price: 5000.0,
    strap: "Black Alligator Leather",
    clasp: "Folding Clasp",
    strapSize: "L 19.5 - 23.0 CM",
  },
}

interface PageProps {
  params: {
    id: string
  }
}

export default function WatchDetailsPage({ params }: PageProps) {
  const watch = allWatchData[params.id as keyof typeof allWatchData]

  if (!watch) {
    notFound()
  }

  return <WatchDetails watch={watch} />
}

export async function generateStaticParams() {
  return Object.keys(allWatchData).map((id) => ({
    id,
  }))
}
