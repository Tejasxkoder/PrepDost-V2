import type { OrbKind } from "./orb-engine";

export interface VoiceModeDef {
  id: string;
  label: string;
  orb: OrbKind;
}

export const VOICE_MODES: readonly VoiceModeDef[] = [
  { id: "aura-2-thalia-en", label: "Alice", orb: "dots" },
  { id: "aura-2-delia-en", label: "Kavya", orb: "plasma" },
  { id: "aura-2-athena-en", label: "Meera", orb: "ring" },
  { id: "aura-2-draco-en", label: "Arjun", orb: "aurora" },
  { id: "aura-2-pluto-en", label: "Kabir", orb: "core" },
  { id: "aura-2-orion-en", label: "Rohan", orb: "bubble" },
  { id: "aura-2-arcas-en", label: "Arcas", orb: "glass" },
  { id: "aura-2-aurora-en", label: "Anaya", orb: "wire" },
  { id: "aura-2-hyperion-en", label: "Hyperion", orb: "speckle" },
  { id: "aura-2-juno-en", label: "Juno", orb: "halo" },
  { id: "aura-2-ophelia-en", label: "Ophelia", orb: "ribbon" },
  { id: "aura-2-vesta-en", label: "Isha", orb: "pixel" },
  { id: "aura-2-andromeda-en", label: "Andromeda", orb: "pearl" },
  { id: "aura-2-aries-en", label: "Aries", orb: "bars" },
];

export function orbForMode(modeId: string): OrbKind {
  return VOICE_MODES.find((m) => m.id === modeId)?.orb ?? VOICE_MODES[0]!.orb;
}
