export type PlotStatus = 'available' | 'booked' | 'reserved';
export type FacingDirection = 'North' | 'East' | 'South' | 'West' | 'North-East' | 'North-West';

export interface Plot {
  id: string; // e.g. 'P-01'
  name: string;
  dimensions: {
    width: number;
    length: number;
    unit: 'ft';
  };
  areaSqFt: number;
  areaSqYd: number;
  basePrice: number;
  status: PlotStatus;
  facing: FacingDirection;
  vastuScore: number; // 0 - 100
  badges: string[];
  description: string;
  coordinates: [number, number][]; // Lat, Lng polygon
  svgPoints: string; // Polygon points in SVG viewbox (0-1000 x 0-700)
  center: [number, number]; // Lat, Lng center
}

export interface Hotspot {
  id: string;
  title: string;
  roomType: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  dimensions: string;
  specs: string[];
  renderUrl: string;
}

export interface ApartmentUnit {
  id: string;
  unitNumber: string;
  tower: 'Alpha' | 'Beta';
  floor: number;
  type: '3 BHK Royal' | '4 BHK Imperial' | 'Sky Villa Penthouse';
  areaSqFt: number;
  carpetAreaSqFt: number;
  price: number;
  status: PlotStatus;
  facing: FacingDirection;
  vastuScore: number;
  floorPlanSvg: string;
  hotspots: Hotspot[];
  specs: {
    balconies: number;
    bathrooms: number;
    parkingSlots: number;
    ceilingHeightFt: number;
  };
}

export interface ConstructionMilestone {
  id: string;
  stage: string;
  targetDate: string;
  percent: number;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  description: string;
  photoUrl: string;
}

export interface ProjectMetadata {
  name: string;
  tagline: string;
  reraNumber: string;
  location: string;
  city: string;
  state: string;
  pincode: string;
  coordinates: [number, number];
  totalAcres: number;
  totalPlots: number;
  totalTowers: number;
  totalUnits: number;
  handoverDate: string;
}
