import { defineVideo } from "./scene.js?v=20261225actionsfx";

const meta = [
  ["nod-head", "Nod your head", "", "body", 17],
  ["close-open-eyes", "Close your eyes, open your eyes", "", "body", 18],
  ["happy-face", "Make a happy face", "", "body", 19],
  ["open-close-mouth", "Open your mouth, close your mouth", "", "body", 21],
  ["clap-hands", "Clap your hands", "", "body", 22],
  ["hold-hands", "Hold hands", "", "body", 24],
  ["stomp-feet", "Stomp your feet", "", "body", 25],
  ["stretch-arms", "Stretch your arms", "", "body", 26],
  ["turn-around", "Turn around", "", "body", 27],
  ["jump-jump", "Jump jump jump", "", "body", 28],
  ["stand-up", "Stand up", "", "body", 29],
  ["sit-down", "Sit down", "", "body", 30],
  ["wave-arms", "Wave your arms", "", "body", 31],
  ["turn-head", "Turn your head", "", "body", 32],
];

const videoCard = (i, prompt, startSound = "pop", opts = {}) =>
  defineVideo(meta[i], prompt, startSound, opts);

export const cards = [
  videoCard(0, "Tap Maisy to nod your head!", "nod-head", { hasAudio: true, fallbackSound: "nod-head" }),
  videoCard(1, "Tap to hear Maisy speak and watch Ostrich close and open his eyes!", "sleep", { hasAudio: true, fallbackSound: "sleep" }),
  videoCard(2, "Tap Koala to make a big happy smile!", "kiss", { hasAudio: true, fallbackSound: "kiss" }),
  videoCard(3, "Tap to hear Maisy speak and watch Charley open and close his mouth!", "boing", { hasAudio: true, fallbackSound: "boing" }),
  videoCard(4, "Tap Tallulah to clap your hands!", "clap-hands", { hasAudio: true, fallbackSound: "clap-hands" }),
  videoCard(5, "Tap to help the friends hold hands!", "hold-hands", { hasAudio: true, fallbackSound: "hold-hands" }),
  videoCard(6, "Tap Tallulah to stomp your feet!", "stomp-feet", { hasAudio: true, fallbackSound: "stomp-feet" }),
  videoCard(7, "Tap Charley to stretch your arms wide!", "stretch-arms", { hasAudio: true, fallbackSound: "stretch-arms" }),
  videoCard(8, "Tap Charley to turn all the way around!", "turn-around", { hasAudio: true, fallbackSound: "turn-around" }),
  videoCard(9, "Tap Koala to jump, jump, jump!", "jump-jump", { hasAudio: true, fallbackSound: "jump-jump" }),
  videoCard(10, "Tap Maisy to stand up tall!", "stand-up", { hasAudio: true, fallbackSound: "stand-up" }),
  videoCard(11, "Tap Maisy to sit down!", "sit-down", { hasAudio: true, fallbackSound: "sit-down" }),
  videoCard(12, "Tap Cyril to wave your arms!", "wave-arms", { hasAudio: true, fallbackSound: "wave-arms" }),
  videoCard(13, "Tap Koala to turn your head!", "turn-head", { hasAudio: true, fallbackSound: "turn-head" }),
];
