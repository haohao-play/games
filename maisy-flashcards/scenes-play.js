import { defineVideo } from "./scene.js?v=20261225pickuptoys";

const meta = [
  ["meow-cat", "Meow like a cat", "", "play", 33],
  ["neigh-horse", "Neigh like a horse", "", "play", 34],
  ["baa-sheep", "Baa like a sheep", "", "play", 35],
  ["woof-dog", "Woof like a dog", "", "play", 36],
  ["hop-kangaroo", "Hop like a kangaroo", "", "play", 37],
  ["walk-elephant", "Walk like an elephant", "", "play", 38],
  ["play-football", "Play football", "", "play", 39],
  ["play-water", "Play with water", "", "play", 40],
  ["ride-bike", "Ride a bike", "", "play", 41],
  ["im-hungry", "I'm hungry", "", "play", 42],
  ["drive-car", "Drive a car", "", "play", 43],
  ["hide-and-seek", "Hide and seek", "", "play", 44],
  ["pick-up-toys", "Pick up your toys", "", "play", 45],
  ["play-guitar", "Play the guitar", "", "play", 46],
  ["go-upstairs", "Go upstairs", "", "play", 47],
  ["get-on-bus", "Get on the bus", "", "play", 48],
];

const specs = [
  ["Tap to hear the cat meow, then Maisy meow back!", "meow", { hasAudio: true, fallbackSound: "meow" }],
  ["Tap to hear the horse neigh, then Maisy neigh back!", "neigh", { hasAudio: true, fallbackSound: "neigh" }],
  ["Tap to hear the sheep baa, then Maisy baa back!", "baa", { hasAudio: true, fallbackSound: "baa" }],
  ["Tap to hear the puppy woof, then Maisy woof back!", "woof", { hasAudio: true, fallbackSound: "woof" }],
  ["Tap to watch the kangaroo hop, then Maisy hop too!", "hop", { hasAudio: true, fallbackSound: "hop" }],
  ["Tap to watch Eddie stomp, then Maisy walk like an elephant!", "elephant", { hasAudio: true, fallbackSound: "elephant" }],
  ["Tap to kick the football!", "kick"],
  ["Tap to splash and play with water!", "water"],
  ["Tap to ride the bike! Ring, ring!", "bell"],
  ["Tap Charley to rub his hungry tummy!", "rumble", { hasAudio: true, fallbackSound: "rumble" }],
  ["Tap the car to zoom forward! Vroom!", "engine"],
  ["Tap to watch Maisy look for her hiding friend! Peek-a-boo!", "hideseek", { hasAudio: true, fallbackSound: "hideseek" }],
  ["Tap to help Charley pick up the toys!", "click"],
  ["Tap Maisy to strum the guitar!", "guitar", { hasAudio: true, fallbackSound: "guitar" }],
  ["Tap Maisy to climb up the stairs!", "count"],
  ["Tap to get on the big red bus!", "horn"],
];

export const cards = meta.map((m, i) => defineVideo(m, specs[i][0], specs[i][1], specs[i][2]));
