// Unbranded Moroccan fleet images + Moroccan documentary sector photos
import img2T from '../assets/images/citerne_2t_blurred_1792111784687.jpg';
import img6T from '../assets/images/citerne_6t_blurred_1792111785141.jpg';
import img15T from '../assets/images/citerne_15t_truck_1792110853723.jpg';
import img33T from '../assets/images/citerne_33t_truck_1792110853656.jpg';
import heroBg from '../assets/images/hero_fleet_bg_1792111785705.jpg';
import sectorHotels from '../assets/images/sector_hotels.jpg';
import sectorUsines from '../assets/images/sector_usines.jpg';
import sectorBtp from '../assets/images/sector_btp.jpg';
import sectorFlottes from '../assets/images/sector_flottes.jpg';
import sectorDomicile from '../assets/images/sector_domicile.jpg';
import sectorUrgence from '../assets/images/sector_urgence.jpg';

export { heroBg };

export interface TruckSpec {
  id: string;
  name: string;
  tonnage: string;
  capacityLitres: string;
  tag: string;
  image: string;
  coverageZone: string;
  idealFor: string;
  dimensions: string;
  equipment: string[];
}

export interface SectorDetail {
  id: string;
  title: string;
  shortLabel: string;
  icon: string;
  image: string;
  badge: string;
  coverageNote: string;
  description: string;
  keyBenefits: string[];
  recommendedTruck: string;
}

export const COMPANY_INFO = {
  name: "PETROPLUS",
  legalName: "PETROPLUS SARL",
  founded: 2021,
  experience: "+20 ans d'expertise dans le secteur pétrolier au Maroc",
  baseCity: "Maroc",
  headquarters: "Bd Allal Fassi, Marstane Amerchich",
  activities: [
    "Transport et distribution de carburants (Gasoil 10, Sans Plomb, Fioul)",
    "Gestion et exploitation de stations-service au Maroc",
    "Approvisionnement B2B et livraison directe sur site",
    "Livraison de proximité (Citerne 2T compacte)",
    "Livraison nationale 6T, 15T et 33T dans tout le Maroc"
  ],
  phones: {
    primary: "+212 6 14 70 43 56",
    primaryRaw: "+212614704356",
    whatsapp: "+212 7 73 80 04 63",
    whatsappRaw: "212773800463",
    emergency247: "+212 6 14 70 43 56",
    emergencyRaw: "+212614704356",
  },
  emails: {
    contact: "contact@petroplus.ma",
    orders: "contact@petroplus.ma",
  },
  googleMapsUrl: "https://maps.google.com/?q=Bd+Allal+Fassi+Marstane+Amerchich",
  workingHoursSummary: {
    office: "Lun - Sam : 07h30 - 19h30",
    deliveries: "Rotations 6j/7 (06h00 - 21h00)",
    emergency: "Urgences : 24h/24 & 7j/7",
  }
};

export const FLEET_DATA: TruckSpec[] = [
  {
    id: "2t",
    name: "Citerne 2 Tonnes",
    tonnage: "2 Tonnes",
    capacityLitres: "Env. 2 400 Litres",
    tag: "Accès Étroits & Résidentiel",
    image: img2T,
    coverageZone: "Urbain & Proximité",
    idealFor: "Résidences, établissements hôteliers, allées étroites et sous-sols.",
    dimensions: "Châssis compact Kia Bongo 4x2, rayon de braquage ultra-court.",
    equipment: [
      "Volumètre digital étalonné",
      "Flexible d'alimentation de 40 mètres",
      "Pistolet avec arrêt automatique",
      "Plaque matières dangereuses 1203"
    ]
  },
  {
    id: "6t",
    name: "Citerne 6 Tonnes",
    tonnage: "6 Tonnes",
    capacityLitres: "Env. 7 200 Litres",
    tag: "PME & Hôtellerie",
    image: img6T,
    coverageZone: "Tout le Maroc",
    idealFor: "Flottes, hôtels moyens, groupes électrogènes et PME.",
    dimensions: "Porteur Mitsubishi Fuso polyvalent et agile.",
    equipment: [
      "Compteur volumétrique avec bon de dépotage",
      "Flexible haute pression de 45m",
      "Pompe de transfert rapide (300 L/min)",
      "Conformité ADR et extincteurs certifiés"
    ]
  },
  {
    id: "15t",
    name: "Citerne 15 Tonnes",
    tonnage: "15 Tonnes",
    capacityLitres: "Env. 18 000 Litres",
    tag: "Usines & Grands Chantiers",
    image: img15T,
    coverageZone: "Tout le Maroc",
    idealFor: "Resorts hôteliers, usines, chantiers BTP et carrières.",
    dimensions: "Porteur lourd haute autonomie pour livraisons massives.",
    equipment: [
      "Cuve multi-compartiments étanches",
      "Pompe haut débit jusqu'à 600 L/min",
      "Jaugeage certifié Métrologie Légale",
      "Traçabilité rigoureuse de la raffinerie au client"
    ]
  },
  {
    id: "33t",
    name: "Citerne 33 Tonnes",
    tonnage: "33 Tonnes",
    capacityLitres: "Env. 40 000 Litres",
    tag: "Grand Vrac Industriel",
    image: img33T,
    coverageZone: "Tout le Maroc",
    idealFor: "Industries lourdes, stations-service et dépôts régionaux.",
    dimensions: "Semi-remorque grand gabarit pour approvisionnement en vrac.",
    equipment: [
      "Citerne routière grand volume compartimentée",
      "Dépotage gravitaire ou par motopompe",
      "Certificats de jaugeage officiel",
      "Suivi télématique en temps réel"
    ]
  }
];

export const SECTORS_DATA: SectorDetail[] = [
  {
    id: "hotels",
    title: "Hôtels, Riads & Resorts",
    shortLabel: "Hôtels & Riads",
    icon: "Building2",
    image: sectorHotels,
    badge: "Discrétion & Continuité",
    coverageNote: "Accès 2T en zone urbaine et tout le Maroc (6T+)",
    description: "Alimentation continue des cuves de chaudière (chauffage chambres & piscines) et des générateurs de secours avec horaires décalés pour préserver le confort des clients.",
    keyBenefits: [
      "Accès aux ruelles et entrées étroites avec le camion 2T",
      "Carburant de qualité préservant vos brûleurs",
      "Livraisons le matin tôt ou de nuit"
    ],
    recommendedTruck: "Citerne 2T ou 6T"
  },
  {
    id: "usines",
    title: "Usines & Unités Industrielles",
    shortLabel: "Usines & Industrie",
    icon: "Factory",
    image: sectorUsines,
    badge: "Tout le Maroc",
    coverageNote: "Livraison dans tout le Maroc (6T, 15T, 33T)",
    description: "Fourniture de Gasoil et Fioul industriel sous contrat régulier ou commande ponctuelle pour usines, minoteries et centrales thermiques avec dépotage certifié.",
    keyBenefits: [
      "Livraisons gros volumes en 15T et 33T",
      "Bons de livraison avec volumétrie étalonnée",
      "Conditions tarifaires B2B au volume"
    ],
    recommendedTruck: "Citerne 15T ou 33T"
  },
  {
    id: "btp",
    title: "Chantiers BTP & Engins",
    shortLabel: "Chantiers BTP",
    icon: "HardHat",
    image: sectorBtp,
    badge: "Tout le Maroc",
    coverageNote: "Sur pistes et chantiers dans tout le Maroc",
    description: "Ravitaillement direct au réservoir des pelles mécaniques, niveleuses, concasseurs et groupes mobiles. Zéro perte de temps pour vos équipes sur site.",
    keyBenefits: [
      "Distribution directe au pistolet sur engin",
      "Horaires flexibles avant le démarrage du quart",
      "Véhicules adaptés aux pistes de chantier"
    ],
    recommendedTruck: "Citerne 6T ou 15T"
  },
  {
    id: "flottes",
    title: "Flottes d'Entreprises",
    shortLabel: "Flottes B2B",
    icon: "Truck",
    image: sectorFlottes,
    badge: "B2B Professionnel",
    coverageNote: "Tout le Maroc pour cuves 6T+",
    description: "Approvisionnement de vos cuves privatives de dépôt pour alimenter flottes de camions, autocars touristiques et véhicules utilitaires.",
    keyBenefits: [
      "Tarification professionnelle au litre",
      "Facturation avec TVA récupérable en DH",
      "Régularité des livraisons planifiées"
    ],
    recommendedTruck: "Citerne 6T, 15T ou 33T"
  },
  {
    id: "domicile",
    title: "Livraison à Domicile & Villas",
    shortLabel: "Domicile & Villas",
    icon: "Home",
    image: sectorDomicile,
    badge: "Proximité 2T",
    coverageNote: "Livraison résidentielle directe en citerne compacte",
    description: "Remplissage propre et soigné de votre cuve de Gasoil pour le chauffage de votre villa ou domaine privé. Le camion 2T passe aisément les allées et portails résidentiels.",
    keyBenefits: [
      "Citerne 2 Tonnes compacte sans dégât aux allées",
      "Flexible long de 40 mètres",
      "Paiement simple à la livraison"
    ],
    recommendedTruck: "Citerne 2 Tonnes"
  },
  {
    id: "urgence",
    title: "Urgence Groupe Électrogène 24/7",
    shortLabel: "Urgence 24/7",
    icon: "Zap",
    image: sectorUrgence,
    badge: "Astreinte Non-Stop",
    coverageNote: "Intervention express sous 2h",
    description: "Alerte niveau bas ou coupure de courant sur votre groupe électrogène critique ? Notre équipe d'astreinte intervient 24h/24 et 7j/7 pour un ravitaillement express.",
    keyBenefits: [
      "Ligne d'astreinte dédiée joignable 24/7",
      "Intervention rapide sous 2 heures",
      "Raccordement d'urgence immédiat"
    ],
    recommendedTruck: "Citerne 2T ou 6T"
  }
];
