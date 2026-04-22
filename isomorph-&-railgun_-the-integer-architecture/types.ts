import { ReactNode } from "react";

export enum VisualType {
  COMPARISON = 'COMPARISON',
  RING_TOPOLOGY = 'RING_TOPOLOGY',
  PRIME_SPIRAL = 'PRIME_SPIRAL',
  SPECTRAL_HOLOGRAPHY = 'SPECTRAL_HOLOGRAPHY',
  DIODE = 'DIODE',
  TIMELINE = 'TIMELINE',
  REFLEX = 'REFLEX',
  RESONANCE = 'RESONANCE',
  PATENT = 'PATENT',
  MARKET = 'MARKET',
}

export interface SlideData {
  id: number;
  title: string;
  visualTitle: string;
  visualType: VisualType;
  narrative: string[];
  tagline: string;
  supports: string;
}

export interface SlideProps {
  data: SlideData;
  isActive: boolean;
}