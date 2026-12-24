import { defineArtCard } from "./scene.js";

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
  ["Tap to click the seatbelts tight!", "click", "pop", "Click!", 2],
  ["Tap to buy a train ticket at the station!", "click", "pop", "Ticket!", 1],
  ["Tap to wait for the bus!", "chirp", "wave", "Bus!", 1],
  ["Tap Maisy to walk through security!", "bell", "drive", "Beep!", 1],
  ["Tap to rock the seesaw up and down!", "boing", "seesaw", "Up & down!", 1],
  ["Tap to ride the rocking horse!", "boing", "seesaw", "Giddy up!", 1],
  ["Tap to slide down the red slide! Wheee!", "wind", "climb", "Wheee!", 3],
  ["Tap to fly the kite high in the sky!", "wind", "wave", "Whoosh!", 1],
];

export const cards = meta.map((m, i) =>
  defineArtCard(m, specs[i][0], {
    sound: specs[i][1],
    motion: specs[i][2],
    badge: specs[i][3],
    goal: specs[i][4],
  }),
);
