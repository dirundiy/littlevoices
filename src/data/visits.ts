import type { CharacterId } from "@/components/characters/Characters";

/**
 * Short, factual "what to expect" walkthroughs. Written generally from the linked
 * MedlinePlus pages; every clinic is different, so each ends with "ask your care team".
 */
export interface Visit {
  id: string;
  title: string;
  tag: string;
  character: CharacterId;
  tint: string;
  steps: string[];
  tips: string[];
  sources: { label: string; url: string }[];
}

export const VISITS: Visit[] = [
  {
    id: "check-up",
    title: "A check-up",
    tag: "Seeing how you're growing",
    character: "fox",
    tint: "bg-cherry-soft",
    steps: [
      "You might wait in a waiting room first. It's okay to bring a book or a comfort toy.",
      "Someone may measure how tall you are and how much you weigh.",
      "The care team may listen to your heart and breathing with a stethoscope, and look in your ears and mouth with a small light.",
      "They will ask some questions. You can answer, point, or show your LittleVoices message.",
      "You can ask questions too, like “What are you doing now?”",
    ],
    tips: ["Ask the care team to tell you before they touch you.", "Your grown-up can usually stay with you."],
    sources: [
      { label: "Health Checkup — MedlinePlus", url: "https://medlineplus.gov/healthcheckup.html" },
      { label: "School age test or procedure preparation — MedlinePlus", url: "https://medlineplus.gov/ency/article/002058.htm" },
    ],
  },
  {
    id: "blood-test",
    title: "A blood test",
    tag: "A tiny bit of blood for checking",
    character: "cat",
    tint: "bg-lilac-soft",
    steps: [
      "You'll sit in a chair or lie down — whichever the team suggests.",
      "A stretchy band may go around your arm. It can feel tight for a short time.",
      "Your skin is cleaned with a wipe that might feel cool.",
      "A small needle is used to collect a little blood into a tube. Many people feel a quick pinch or sting.",
      "Afterwards, a cotton ball or plaster goes on the spot.",
    ],
    tips: ["It's okay to look away, hold your grown-up's hand, or squeeze a toy.", "You can tell the team if you need a moment to get ready."],
    sources: [
      { label: "Laboratory Tests — MedlinePlus", url: "https://medlineplus.gov/labtests.html" },
      { label: "Blood draw (venipuncture) — MedlinePlus", url: "https://medlineplus.gov/ency/article/003423.htm" },
    ],
  },
  {
    id: "x-ray",
    title: "An X-ray",
    tag: "A picture of the inside",
    character: "owl",
    tint: "bg-leaf-soft",
    steps: [
      "An X-ray takes a picture of the inside of your body, like your bones.",
      "You might change into a gown and take off things like jewelry or clips.",
      "You'll be helped into position on a table or standing by a board.",
      "You need to stay very still for a moment while the picture is taken. You can't feel the X-ray itself.",
      "Your grown-up might wait nearby, wear a special apron, or stand behind a screen.",
    ],
    tips: ["Practice being a statue at home!", "Ask what the machine will do before it starts."],
    sources: [{ label: "X-Rays — MedlinePlus", url: "https://medlineplus.gov/xrays.html" }],
  },
  {
    id: "waiting",
    title: "Waiting & getting ready",
    tag: "Before your name is called",
    character: "frog",
    tint: "bg-sand-soft",
    steps: [
      "Sometimes there's a wait before the visit starts. That's normal.",
      "Bring something calming — a book, a small toy, or music with headphones if allowed.",
      "Use LittleVoices with your grown-up to get your message ready.",
      "When it's your turn, you can show your message or let your grown-up share it.",
    ],
    tips: ["If the room is loud or bright, you can ask if there's a quieter place to wait.", "It's okay to ask for a break."],
    sources: [{ label: "Preschooler test or procedure preparation — MedlinePlus", url: "https://medlineplus.gov/ency/article/002057.htm" }],
  },
];
