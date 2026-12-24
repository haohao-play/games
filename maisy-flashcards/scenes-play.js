import { defineArtCard, defineVideo } from "./scene.js";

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
  ["Tap the cat to hear it meow!", "meow", "pop", "Meow!", 1],
  ["Tap the horse to hear it neigh!", "hooves", "bounce", "Neigh!", 1],
  ["Tap the three little sheep! Baa, baa!", "baa", "bounce", "Baa!", 3],
  ["Tap the puppy to hear it woof!", "woof", "pop", "Woof!", 1],
  ["Tap to make the kangaroo hop!", "boing", "jump", "Hop!", 1],
  ["Tap Eddie to stomp like an elephant!", "step", "stomp", "Stomp!", 1],
  ["Tap to kick the football!", "kick", "bounce", "Goal!", 1],
  ["Tap to splash and play with water!", "water", "wave", "Splash!", 1],
  ["Tap to ride the bike! Ring, ring!", "bell", "drive", "Ring ring!", 1],
  ["Tap Charley to hear his hungry tummy!", "rumble", "pop", "Yummy!", 1],
  ["Tap the car to zoom forward! Vroom!", "engine", "drive", "Vroom!", 1],
  ["Tap the sofa to play hide and seek!", "ding", "pop", "Peekaboo!", 1],
  ["Tap to help Charley pick up the toys!", "click", "wave", "Tidy up!", 3],
  ["Tap Maisy to strum the guitar!", "guitar", "wave", "♪ ♫ ♪", 1],
  ["Tap Maisy to climb up the stairs!", "count", "climb", "Step up!", 3],
  ["Tap to get on the big red bus!", "horn", "drive", "Beep beep!", 1],
];

const videoReady = new Set([33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44]);

export const cards = meta.map((m, i) =>
  videoReady.has(m[4])
    ? defineVideo(m, specs[i][0], specs[i][1])
    : defineArtCard(m, specs[i][0], {
        sound: specs[i][1],
        motion: specs[i][2],
        badge: specs[i][3],
        goal: specs[i][4],
      }),
);
