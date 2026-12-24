import { defineArtCard, defineVideo } from "./scene.js";

const meta = [
  ["nod-head", "Nod your head", "", "body", 17],
  ["close-eyes", "Close your eyes", "", "body", 18],
  ["happy-face", "Make a happy face", "", "body", 19],
  ["open-eyes", "Open your eyes", "", "body", 20],
  ["open-mouth", "Open your mouth", "", "body", 21],
  ["clap-hands", "Clap your hands", "", "body", 22],
  ["close-mouth", "Close your mouth", "", "body", 23],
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

const specs = [
  ["Tap Maisy to nod your head!", "ding", "nod", "Nod!"],
  ["Tap Ostrich to close your eyes!", "sleep", "blink", "Shhh..."],
  ["Tap Koala to make a big happy smile!", "kiss", "pop", "Smile!"],
  ["Tap Ostrich to open your eyes!", "bell", "blink", "Peek!"],
  ["Tap Charley to open your mouth wide!", "boing", "pop", "Aaaah!"],
  ["Tap Tallulah to clap your hands!", "clap", "wave", "Clap!"],
  ["Tap Charley to close your mouth!", "snap", "pop", "Mmm!"],
  ["Tap to help the friends hold hands!", "ding", "wave", "Friends!"],
  ["Tap Tallulah to stomp your feet!", "step", "stomp", "Stomp!"],
  ["Tap Charley to stretch your arms wide!", "zip", "stretch", "Stretch!"],
  ["Tap Charley to turn all the way around!", "wind", "spin", "Spin!"],
  ["Tap Koala to jump, jump, jump!", "boing", "jump", "Jump!"],
  ["Tap Maisy to stand up tall!", "boing", "stretch", "Up!"],
  ["Tap Maisy to sit down!", "step", "nod", "Sit!"],
  ["Tap Cyril to wave your arms!", "wind", "wave", "Wave!"],
  ["Tap Koala to turn your head!", "ding", "turn", "Look!"],
];

const videoReady = new Set([17, 18, 19, 20]);

export const cards = meta.map((m, i) =>
  videoReady.has(m[4])
    ? defineVideo(m, specs[i][0], specs[i][1])
    : defineArtCard(m, specs[i][0], {
        sound: specs[i][1],
        motion: specs[i][2],
        badge: specs[i][3],
      }),
);
