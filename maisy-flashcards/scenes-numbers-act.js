import { defineVideo } from "./scene.js?v=20261225wavehand";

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
  ["Tap to give 1 big hug!", "num-act-1", "pop", "Hug!", 1, 0],
  ["Tap to touch your toes 2 times!", "num-act-2", "nod", "Touch!", 2, 0],
  ["Tap to blink your eyes 3 times!", "num-act-3", "blink", "Blink!", 3, 0],
  ["Tap to help Maisy hop 4 times!", "num-act-4", "jump", "Hop!", 4, 0],
  ["Tap to take 5 steps back!", "num-act-5", "stomp", "Back!", 5, -14],
  ["Tap to stomp 6 times with Maisy!", "num-act-6", "stomp", "Stomp!", 6, 0],
  ["Tap to give 7 sweet kisses!", "num-act-7", "pop", "♥", 7, 0],
  ["Tap to wave your hand 8 times!", "num-act-8", "wave", "Wave!", 8, 0],
  ["Tap to walk 9 steps forward!", "num-act-9", "stomp", "Forward!", 9, 10],
  ["Tap to clap 10 times with Maisy!", "num-act-10", "wave", "Clap!", 10, 0],
];

export const cards = meta.map((m, i) =>
  defineVideo(
    m,
    specs[i][0],
    specs[i][1],
    m[0] === "num-act-6" || m[0] === "num-act-8"
      ? { hasAudio: true, fallbackSound: m[0] }
      : {},
  ),
);
