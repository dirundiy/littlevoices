/**
 * Every choice a child can make in the journey. The AI service only ever receives
 * IDs from these fixed lists — never free text — so no identifying information can
 * be sent to it.
 */

export type FaceKind = "happy" | "calm" | "brave" | "nervous" | "scared" | "sad" | "cross" | "tired" | "confused";

export interface FeelingOption {
  id: FaceKind;
  label: string;
  /** Word used in the message: "I feel ___." */
  word: string;
  hint: string;
}

export const FEELINGS: FeelingOption[] = [
  { id: "happy", label: "Happy", word: "happy", hint: "I feel good or cheerful." },
  { id: "calm", label: "Calm", word: "calm", hint: "I feel quiet and okay inside." },
  { id: "brave", label: "Brave", word: "brave", hint: "I can try even if it's hard." },
  { id: "nervous", label: "Nervous", word: "nervous", hint: "Butterflies or worried thoughts." },
  { id: "scared", label: "Scared", word: "scared", hint: "Something feels frightening." },
  { id: "sad", label: "Sad", word: "sad", hint: "I feel down or teary." },
  { id: "cross", label: "Angry", word: "angry", hint: "I feel cross or upset." },
  { id: "tired", label: "Tired", word: "tired", hint: "Sleepy or low on energy." },
  { id: "confused", label: "Confused", word: "confused", hint: "I don't understand what's happening." },
];

export type BodyView = "front" | "back";

export interface BodyRegion {
  id: string;
  label: string;
  /** Noun used in the message: "My ___ feel(s) uncomfortable." */
  noun: string;
  plural: boolean;
  views: BodyView[];
}

export const BODY_REGIONS: BodyRegion[] = [
  { id: "head", label: "Head", noun: "head", plural: false, views: ["front", "back"] },
  { id: "eyes", label: "Eyes", noun: "eyes", plural: true, views: ["front"] },
  { id: "ears", label: "Ears", noun: "ears", plural: true, views: ["front", "back"] },
  { id: "mouth", label: "Mouth & teeth", noun: "mouth", plural: false, views: ["front"] },
  { id: "throat", label: "Throat", noun: "throat", plural: false, views: ["front"] },
  { id: "neck", label: "Neck", noun: "neck", plural: false, views: ["back"] },
  { id: "chest", label: "Chest", noun: "chest", plural: false, views: ["front"] },
  { id: "tummy", label: "Tummy", noun: "stomach", plural: false, views: ["front"] },
  { id: "upper-back", label: "Upper back", noun: "upper back", plural: false, views: ["back"] },
  { id: "lower-back", label: "Lower back", noun: "lower back", plural: false, views: ["back"] },
  { id: "arms", label: "Arms", noun: "arms", plural: true, views: ["front", "back"] },
  { id: "hands", label: "Hands", noun: "hands", plural: true, views: ["front", "back"] },
  { id: "legs", label: "Legs", noun: "legs", plural: true, views: ["front", "back"] },
  { id: "feet", label: "Feet", noun: "feet", plural: true, views: ["front", "back"] },
];

/** Optional "how much" scale. There is deliberately no default and no interpretation. */
export const SCALE = [
  { value: 1, label: "A tiny bit" },
  { value: 2, label: "A little" },
  { value: 3, label: "Some" },
  { value: 4, label: "A lot" },
  { value: 5, label: "Very, very much" },
] as const;

export interface ComfortOption {
  id: string;
  label: string;
  /** Completes "I would like ___." */
  phrase: string;
  /** Words the AI message must contain to show this choice was kept. */
  keyTerms: string[];
}

export const COMFORTS: ComfortOption[] = [
  { id: "parent-nearby", label: "My parent nearby", phrase: "my parent to stay nearby", keyTerms: ["parent"] },
  { id: "carer-nearby", label: "My carer nearby", phrase: "my carer to stay nearby", keyTerms: ["carer"] },
  { id: "quiet-room", label: "A quiet room", phrase: "a quiet room", keyTerms: ["quiet"] },
  { id: "explain-first", label: "Tell me what will happen first", phrase: "to be told what will happen before it happens", keyTerms: ["what will happen"] },
  { id: "take-break", label: "Time for a break", phrase: "to take a break", keyTerms: ["break"] },
  { id: "comfort-object", label: "My comfort toy or blanket", phrase: "to keep my comfort toy or blanket with me", keyTerms: ["comfort toy", "blanket"] },
  { id: "hold-hand", label: "Someone to hold my hand", phrase: "someone to hold my hand", keyTerms: ["hold my hand"] },
  { id: "lights-lower", label: "Lights a bit lower", phrase: "the lights to be a bit lower", keyTerms: ["lights"] },
];

export interface BotherOption {
  id: string;
  label: string;
  /** Subject of "___ bother(s) me." */
  phrase: string;
  plural: boolean;
  keyTerms: string[];
}

export const BOTHERS: BotherOption[] = [
  { id: "loud-noises", label: "Loud noises", phrase: "loud noises", plural: true, keyTerms: ["noise"] },
  { id: "bright-lights", label: "Bright lights", phrase: "bright lights", plural: true, keyTerms: ["bright"] },
  { id: "waiting", label: "Waiting a long time", phrase: "waiting a long time", plural: false, keyTerms: ["waiting"] },
  { id: "touch-no-warning", label: "Being touched without warning", phrase: "being touched without warning", plural: false, keyTerms: ["touched"] },
  { id: "crowded", label: "Lots of people in the room", phrase: "lots of people in the room", plural: true, keyTerms: ["people"] },
];

export type AnswerState = "answered" | "not-sure" | "skipped" | "none";

export interface Selections {
  feelings: { state: Exclude<AnswerState, "none">; ids: FaceKind[] };
  /** "none" = the child chose "nothing feels uncomfortable". */
  body: { state: AnswerState; ids: string[]; scale: number | null };
  comforts: { state: Exclude<AnswerState, "none">; ids: string[]; bothers: string[] };
}

export const EMPTY_SELECTIONS: Selections = {
  feelings: { state: "answered", ids: [] },
  body: { state: "answered", ids: [], scale: null },
  comforts: { state: "answered", ids: [], bothers: [] },
};
