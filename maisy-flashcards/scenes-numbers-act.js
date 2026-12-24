import { defineArtCard, defineVideo } from "./scene.js";

const meta = [
  ["num-act-1", "Give 1 hug", "", "numbers_act", 49],
  ["num-act-2", "Touch your toes 2 times", "", "numbers_act", 50],
  ["num-act-3", "Blink your eyes 3 times", "", "numbers_act", 51],
  ["num-act-4", "Hop 4 times", "", "numbers_act", 52],
  ["num-act-5", "5 steps back", "", "numbers_act", 53],
  ["num-act-6", "Stomp 6 times", "", "numbers_act", 54],
  ["num-act-7", "Kiss 7 times", "", "numbers_act", 55],
  ["num-act-8", "Wave your hand 8 times", "", "numbers_act", 56],
  ["num-act-9", "9 steps forward", "", "numbers_act", 57],
  ["num-act-10", "Clap 10 times", "", "numbers_act", 58],
];

const specs = [
  ["Tap to give 1 big hug!", "kiss", "pop", "Hug!", 1, 0],
  ["Tap twice to touch your toes 2 times!", "boing", "nod", "Touch!", 2, 0],
  ["Tap to blink your eyes 3 times!", "ding", "blink", "Blink!", 3, 0],
  ["Tap to help Maisy hop 4 times!", "boing", "jump", "Hop!", 4, 0],
  ["Tap to take 5 steps back!", "step", "stomp", "Back!", 5, -14],
  ["Tap to stomp 6 times with Maisy!", "step", "stomp", "Stomp!", 6, 0],
  ["Tap to give 7 sweet kisses!", "kiss", "pop", "♥", 7, 0],
  ["Tap to wave your hand 8 times!", "wind", "wave", "Wave!", 8, 0],
  ["Tap to walk 9 steps forward!", "step", "stomp", "Forward!", 9, 10],
  ["Tap to clap 10 times with Maisy!", "clap", "wave", "Clap!", 10, 0],
];

const videoReady = new Set([49, 50, 51, 52, 53, 54, 55, 56]);

export const cards = meta.map((m, i) =>
  videoReady.has(m[4])
    ? defineVideo(m, specs[i][0], specs[i][1])
    : defineArtCard(m, specs[i][0], {
        sound: specs[i][1],
        motion: specs[i][2],
        badge: specs[i][3],
        goal: specs[i][4],
        stepShift: specs[i][5],
      }),
);
