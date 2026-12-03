import { getAssetUrl } from '../utils/paths';

export const GAME_CONFIG = {
  // Background Music Configuration
  music: {
    songTitle: "Level 1 Song",
    songFileUrl: getAssetUrl("audio/level 1 song.mp3"),
    volume: 0.30, // 25-35% as requested
  },

  // Birthday Letter Configuration (Easily customizable for personal messages)
  letter: {
    recipientName: "",
    greeting: "Hey Jazlyn,",
    title: "",
    dateText: "",
    paragraphs: [
      "Yeah, yeah, I know it's been so long, and honestly, I seriously don't even know what to say or how to say it. I don't know what I'm supposed to do right now. I'm just... blank. There are so many things in my mind, so many things I want to tell you, but somehow, when it comes to actually putting them into words, I have nothing. I guess some feelings are just too difficult to explain.",
      "Anyway, today is your day, and more than anything, I just want you to be happy. I wanna see you smiling, laughing, being your silly little self and enjoying every bit of your day. Please be happy, okay? You deserve so many beautiful things in life. That's honestly why I made all of this for you. Just to make you smile, even if it's only for a little while. I wanted to do something special for you, something that could remind you how precious you are.",
      "I miss you. A lot. I don't even know how to properly describe how much. There are so many things I want to tell you, so many random things I want to share, and so many little moments I wish I could experience with you again. I hope you're doing great in your exams, in life, and in everything else. I hope things are going well for you. I hope you're eating properly, taking care of yourself, getting enough rest and not stressing yourself too much. And please don't forget to smile, you idiot. :)",
      "And honestly, I feel so lucky that I met you. I'm so lucky that I got to know you, talk to you and share so many beautiful moments together. We've made so many memories, and I genuinely cherish every single one of them. Our conversations, our stupid little moments, the laughs, the arguments, the random games, the movies and all those silly things we used to do. I don't think you realise how much those little things mean to me. They might seem ordinary, but they're some of my favourite memories.",
      "I love you so much, and I hope you never doubt how special you are. You're genuinely such a sweet, charming and wonderful person, even though you can be an absolute headache sometimes. Hahaha. But that's you, and I wouldn't want you to stop being yourself. I hope you never feel like you have to change who you are to make yourself lovable. You're allowed to be silly, annoying, emotional, dramatic and everything in between. You deserve to be loved in every version of yourself.",
      "And please, keep going. You still have so many things to do, so many dreams to chase and so many beautiful experiences waiting for you. I hope you get everything you've ever wished for. I hope you become the person you've always wanted to be. I hope life surprises you with the kind of happiness you never even knew you needed. And whenever things get difficult, I hope you remember how capable and strong you are. I'm genuinely proud of you, okay? Don't ever forget that.",
      "I hope you like the watermelons and the cake. I honestly don't even know how they turned out or whether you'll actually like them, but I genuinely tried my best. I'm not an artist, okay? So please deal with whatever the hell I managed to make. Hahaha. But I made all of it for you, and that's what matters to me. Every little thing was made with so much love, and I just wanted to give you something that came from me.",
      "I hope this birthday brings you endless smiles, unexpected happiness, beautiful memories and everything your little heart wishes for. I hope you laugh until your stomach hurts, eat lots of cake, get spoiled with affection and have absolutely no reason to be sad today.",
      "And lastly, I just want you to know that I'm really glad you exist. Somewhere in this ridiculously huge world, there is a person named Jazlyn who makes ordinary things feel a little more special. And I'm really, really glad I got to know her.",
      "**Happy Birthday, Jazlyn. <3**",
      "I hope you have the prettiest birthday ever.",
      "Muahhhhh. Take care of yourself, you little idiot. 🤍"
    ],
    closing: "",
    signature: "",
  },

  // Physics & Gameplay Tuning
  player: {
    moveSpeed: 7.5,
    runSpeedMultiplier: 1.45,
    jumpForce: 8.5,
    doubleJumpForce: 7.8,
    gravity: 24.0,
    turnSmoothing: 0.12,
    radius: 0.5,
    height: 1.6,
  },

  psyduck: {
    pickupRadius: 2.2,
    throwSpeed: 16.0,
    runThrowSpeedMultiplier: 1.35,
    throwUpwardBias: 4.5,
    bounceRestitution: 0.5,
    friction: 0.98,
    radius: 0.55,
  },

  bowling: {
    laneWidth: 4.2,
    laneLength: 22.0,
    pinSpacing: 0.7,
    pinRadius: 0.22,
    pinHeight: 1.0,
    pinsCount: 10,
  },

  camera: {
    distance: 6.5,
    height: 3.2,
    fov: 60,
    sensitivity: 0.0028,
  }
};
