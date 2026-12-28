// Edit this file to add or swap videos. Put the .mp4 in /media and a poster .jpg in /posters.
// kind: "v" = vertical 9:16, "h" = horizontal 16:9
// Three groups; each project is one scrollable row. A new series goes into the "series" group.
window.GROUPS = [
  {
    id: "apps", name: "App Ads", note: "Mobile app creatives",
    projects: [
      {
        id: "prequel-hula", name: "Prequel & Hula", tag: "AI photo & video apps · 9:16 ads", accent: "#ff4d6d",
        text: "Selfie-to-video and effect-driven ads for two AI photo and video apps.",
        clips: [
          { slug: "hula-fairy", title: "Hula — Fairy", kind: "v" },
          { slug: "hula-vampire", title: "Hula — Vampire", kind: "v" },
          { slug: "hula-boxer", title: "Hula — Boxer", kind: "v" },
          { slug: "hula-baby", title: "Hula — Baby boss", kind: "v" },
          { slug: "hula-cartoon", title: "Hula — Cartoon", kind: "v" },
          { slug: "hula-street", title: "Hula — Street style", kind: "v" },
          { slug: "prequel-1", title: "Prequel — Transform into art", kind: "v" },
          { slug: "prequel-2", title: "Prequel — Sunset lamp", kind: "v" },
          { slug: "prequel-3", title: "Prequel — Create without limits", kind: "v" },
          { slug: "prequel-4", title: "Prequel — Photo into a masterpiece", kind: "v" }
        ]
      },
      {
        id: "appads", name: "Clearer & Slate AI", tag: "AI UGC app ads · 9:16", accent: "#3b9dff",
        text: "AI content generation in a UGC style for two mobile apps.",
        clips: [
          { slug: "slate-messing", title: "Slate AI — no more retakes", kind: "v" },
          { slug: "slate-creators", title: "Slate AI — creators’ tool", kind: "v" },
          { slug: "slate-viral", title: "Slate AI — going viral", kind: "v" },
          { slug: "slate-script", title: "Slate AI — no memorising", kind: "v" },
          { slug: "slate-onetake", title: "Slate AI — one take", kind: "v" },
          { slug: "slate-lavalier", title: "Slate AI — lavalier mic POV", kind: "v" },
          { slug: "clearer-performers", title: "Clearer — high performers", kind: "v" },
          { slug: "clearer-barista", title: "Clearer — barista story", kind: "v" },
          { slug: "clearer-month-v5", title: "Clearer — a month ago", kind: "v" },
          { slug: "clearer-cta", title: "Clearer — call to action", kind: "v" },
          { slug: "clearer-badnews", title: "Clearer — bad news", kind: "v" },
          { slug: "clearer-duolingo", title: "Clearer — like Duolingo", kind: "v" },
          { slug: "clearer-badnews-v2", title: "Clearer — speech skill", kind: "v" }
        ]
      },
      {
        id: "intellecto", name: "Intellecto Kids", tag: "Kids learning app · 9:16 ads", accent: "#ffb877",
        text: "UGC-style and AI character ads for a children’s learning app.",
        clips: [
          { slug: "ik-dino", title: "Dinosaurs", kind: "v" },
          { slug: "ik-read", title: "Learn to read", kind: "v" },
          { slug: "ik-screen", title: "Screen-time story", kind: "v" },
          { slug: "ik-brain-1", title: "Brain story 1", kind: "v" },
          { slug: "ik-tips", title: "Parenting tips", kind: "v" },
          { slug: "ik-kids", title: "Kid characters", kind: "v" }
        ]
      }
    ]
  },
  {
    id: "series", name: "AI Series", note: "Raia in Hogwarts · 15 episodes",
    projects: [
      {
        id: "hogwarts", name: "Raia in Hogwarts", tag: "AI series · 15 episodes · 9:16", accent: "#e8b84a",
        text: "Vertical entertainment series: AI-generated scenes and dialogue, consistent characters across episodes, edit and subtitles in After Effects.",
        clips: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(function (n) {
          return { slug: "hogwarts-ep" + n, title: "Episode " + n, kind: "v" };
        })
      }
    ]
  },
  {
    id: "personal", name: "Personal AI Work", note: "Latest experiments",
    projects: [
      {
        id: "experiments", name: "", tag: "Experiments · latest AI video", accent: "#8b5cff",
        text: "Personal projects exploring what the newest AI video tools can do.",
        start: 1,   // the row opens on this clip; earlier and later ones are reached by scrolling
        clips: [
          { slug: "own-film-characters", title: "Film characters", kind: "v" },
          { slug: "own-hippogriff", title: "Hippogriff flight", kind: "v" },
          { slug: "dragon-candle", title: "Dragon series — candle", kind: "v" },
          { slug: "own-venice", title: "Venice witch", kind: "v" },
          { slug: "dragon-street", title: "Dragon series — street", kind: "v" },
          { slug: "own-dragon-selfie", title: "Dragon series — selfie", kind: "v" },
          { slug: "syntx-1", title: "Syntx — test assignment 1", kind: "v" },
          { slug: "syntx-2", title: "Syntx — test assignment 2", kind: "v" },
          { slug: "own-throne", title: "Throne kitten", kind: "v" },
          { slug: "own-retro", title: "Retro music video", kind: "v" },
          { slug: "own-anime-edit", title: "Film and anime edit", kind: "v" },
          { slug: "own-dragon-bee", title: "Dragon series — bee costume", kind: "v" },
          { slug: "own-mermaid", title: "Mermaid", kind: "v" }
        ]
      }
    ]
  }
];

// Tool hashtags shown under every project. A project can add its own through "more".
window.TOOLS = [
  ["Edit", ["AdobeAfterEffects"]],
  ["AI video", ["Seedance", "Veo3"]],
  ["AI image", ["GPTImage2", "NanoBanana"]]
];

(function () {
  var series = window.GROUPS[1].projects[0];       // Raia in Hogwarts
  series.more = [["AI video", ["Magi2", "MiniMax"]], ["AI audio", ["ElevenLabs"]]];
  series.note = "Fan-made, non-commercial project. Harry Potter and Hogwarts belong to their respective rights holders; this series is not affiliated with or endorsed by them.";
  series.making = {
    role: "My role: idea, script, direction, character and location design, generation, voices and edit.",
    steps: [
      ["Story and script", "Season arc, then a scene-by-scene script for each episode."],
      ["Reference library", "Sheets for every character, the dragon and each location, so they stay the same from shot to shot."],
      ["Image and video generation", "Shots are generated from those references, then selected and regenerated where needed."],
      ["Voices", "A separate voice for each character, with lines kept in one library."],
      ["Edit", "Cut, sound, titles and subtitles in Adobe After Effects."]
    ],
    refs: [{"title":"Character references","items":[["raia","Raia"],["finn","Finn"],["mara","Mara"],["vale","Vale"]]},{"title":"Dragon references","items":[["gnocci","Gnocci"],["gnocci-halloween","Gnocci, Halloween episode"]]},{"title":"Location references","items":[["corridor","Corridor, day"],["corridor-night","Corridor, night"],["hogsmeade","Hogsmeade, winter"],["great-hall","Great Hall, Halloween"]]}]
  };
})();
