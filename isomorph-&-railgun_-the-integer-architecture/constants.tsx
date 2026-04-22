import { SlideData, VisualType } from './types';

export const SLIDES: SlideData[] = [
  {
    id: 1,
    title: "The Thermodynamic Wall",
    visualTitle: "Why Current Chips Waste Power",
    visualType: VisualType.COMPARISON,
    narrative: [
      "Standard Chips: Floating-point math creates high switching activity and energy loss via 'quantization friction'.",
      "Isomorph + Railgun: Integer-only logic means low transistor toggles and zero rounding losses.",
    ],
    tagline: "Floating-point math wastes energy. Recursive physics demands integer precision.",
    supports: "Eliminates quantization friction & false gradients."
  },
  {
    id: 2,
    title: "Matched Arithmetic Topology",
    visualTitle: "Isomorphic Mapping to Irrational Physics",
    visualType: VisualType.RING_TOPOLOGY,
    narrative: [
      "Irrational constants (π, ϕ) are approximated by integer rotations inside a residue ring.",
      "Alignment eliminates the need for power-hungry floating-point multiplication.",
    ],
    tagline: "We don’t approximate physics. We reshape hardware to match it.",
    supports: "Isomorphic Approximation rationale."
  },
  {
    id: 3,
    title: "Prime Geometry Engine",
    visualTitle: "Spectral Analysis Without FFT",
    visualType: VisualType.PRIME_SPIRAL,
    narrative: [
      "Incoming integer data creates geometric patterns in modular space.",
      "The modular spectrogram rises and falls in real-time, entirely via integer operations.",
    ],
    tagline: "We extract harmonics without transforms, floating point, or energy loss.",
    supports: "Prime Geometry Engine pipeline."
  },
  {
    id: 4,
    title: "The Spectral Hologram",
    visualTitle: "Capturing Time as Geometry",
    visualType: VisualType.SPECTRAL_HOLOGRAPHY,
    narrative: [
      "We don't compute frequency. We let the signal build its own shape in memory.",
      "Periodic signals hit the same 'tiles' repeatedly, building a geometric spike. Noise scatters flat.",
      "The 'Shutter' resets the grid, giving us instant temporal resolution without the Heisenberg uncertainty of FFTs."
    ],
    tagline: "The signal amplifies itself simply by existing.",
    supports: "Zero-latency frequency detection via topological resonance."
  },
  {
    id: 5,
    title: "Kinetic Interlock Security",
    visualTitle: "One-Way Hardware",
    visualType: VisualType.DIODE,
    narrative: [
      "Standard pipelines use reconstruction logic, leaving them vulnerable.",
      "Our computational diode flows forward, but never back. No Mixed-Radix Conversion.",
    ],
    tagline: "No reconstruction = no attack surface.",
    supports: "Unidirectional logic for security & efficiency."
  },
  {
    id: 6,
    title: "Railgun Data Transport",
    visualTitle: "Using Dead Time for Smart Work",
    visualType: VisualType.TIMELINE,
    narrative: [
      "Traditional buses idle during memory latency (tCAS).",
      "Railgun performs transcoding, entropy reduction, and security checks during these gaps.",
    ],
    tagline: "We turn memory latency into computation time.",
    supports: "IMT logic & entropy control."
  },
  {
    id: 7,
    title: "Reflex Hardware AI",
    visualTitle: "A Chip That Thinks Without Floating Point",
    visualType: VisualType.REFLEX,
    narrative: [
      "Signal → Residue Encoding → Phase Rotation → Trigger.",
      "No OS, no model weights, just reflex logic triggered by modular resonance.",
    ],
    tagline: "When modular harmonics align, our chip acts — instantly.",
    supports: "Zero-latency edge AI."
  },
  {
    id: 8,
    title: "Integer Resonance Substrate",
    visualTitle: "Computing with Geometry",
    visualType: VisualType.RESONANCE,
    narrative: [
      "Quasi-logarithmic prime spiral encodes signal patterns.",
      "Computation is simply the detection of dense co-activations (resonance).",
    ],
    tagline: "We compute by resonance, not instruction.",
    supports: "Thermodynamic advantage via phase correlation."
  },
  {
    id: 9,
    title: "The IP Moat",
    visualTitle: "Patented Physics, Not Just Code",
    visualType: VisualType.PATENT,
    narrative: [
      "Filings cover Railgun, Isomorph, and Prime Geometry Engine.",
      "Overlaps with Edge AI, Cryptography, and Neuromorphic computing.",
    ],
    tagline: "Our moat is not just patents. It’s physics.",
    supports: "Defensible IP Strategy."
  },
  {
    id: 10,
    title: "The Business Case",
    visualTitle: "$100M+ Opportunity",
    visualType: VisualType.MARKET,
    narrative: [
      "The only field-dynamic processor for zero-quantization compute.",
      "Targets: Secure Edge Inference, FHE Acceleration, Neuromorphic Sensing.",
    ],
    tagline: "This isn’t just efficient. It’s the only architecture aligned with physics.",
    supports: "Market positioning against GPUs/DSPs."
  }
];