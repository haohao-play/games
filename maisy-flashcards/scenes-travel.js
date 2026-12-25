import { defineVideo } from "./scene.js?v=20261225recheck";

const meta = [
  ["fasten-seatbelt", "Fasten your seatbelt", "", "travel", 69],
  ["buy-ticket", "Buy a ticket", "", "travel", 70],
  ["wait-bus", "Wait for the bus", "", "travel", 71],
  ["go-security", "Go through security", "", "travel", 72],
  ["play-seesaw", "Play on the seesaw", "", "travel", 73],
  ["rocking-horse", "Ride a rocking horse", "", "travel", 74],
  ["play-slide", "Play on the slide", "", "travel", 75],
  ["fly-kite", "Fly a kite", "", "travel", 76],
];

const specs = [
  ["Tap to buckle the loose seatbelts tight! Click!", "seatbelt", { hasAudio: true, fallbackSound: "seatbelt" }],
  ["Tap to buy a train ticket at the station!", "click", { hasAudio: true, fallbackSound: "click" }],
  ["Tap to wait for the bus!", "chirp", { hasAudio: true, fallbackSound: "chirp" }],
  ["Tap Maisy to walk through security and send her suitcase along the conveyor belt! Beep!", "security", { hasAudio: true, fallbackSound: "security" }],
  ["Tap to rock the seesaw up and down!", "play-seesaw", { hasAudio: true, fallbackSound: "play-seesaw" }],
  ["Tap to ride the rocking horse!", "rocking-horse", { hasAudio: true, fallbackSound: "rocking-horse" }],
  ["Tap to slide down the red slide! Wheee!", "playslide", { hasAudio: true, fallbackSound: "playslide" }],
  ["Tap to fly the kite high in the sky!", "fly-kite", { hasAudio: true, fallbackSound: "fly-kite" }],
];

export const cards = meta.map((m, i) =>
  defineVideo(m, specs[i][0], specs[i][1], typeof specs[i][2] === "object" ? specs[i][2] : undefined),
);
