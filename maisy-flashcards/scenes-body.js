import { defineVideo } from "./scene.js?v=20261225turnaround";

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
  videoCard(0, "Tap Maisy to nod your head!", "ding"),
  videoCard(1, "Tap to hear Maisy speak and watch Ostrich close and open his eyes!", "sleep", { hasAudio: true, fallbackSound: "sleep" }),
  videoCard(2, "Tap Koala to make a big happy smile!", "kiss", { hasAudio: true, fallbackSound: "kiss" }),
  videoCard(3, "Tap to hear Maisy speak and watch Charley open and close his mouth!", "boing", { hasAudio: true, fallbackSound: "boing" }),
  videoCard(4, "Tap Tallulah to clap your hands!", "clap"),
  videoCard(5, "Tap to help the friends hold hands!", "ding"),
  videoCard(6, "Tap Tallulah to stomp your feet!", "step"),
  videoCard(7, "Tap Charley to stretch your arms wide!", "zip"),
  videoCard(8, "Tap Charley to turn all the way around!", "wind"),
  videoCard(9, "Tap Koala to jump, jump, jump!", "boing"),
  videoCard(10, "Tap Maisy to stand up tall!", "boing"),
  videoCard(11, "Tap Maisy to sit down!", "step"),
  videoCard(12, "Tap Cyril to wave your arms!", "wind"),
  videoCard(13, "Tap Koala to turn your head!", "ding"),
];
