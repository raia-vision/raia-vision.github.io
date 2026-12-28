// Edit this file to add or swap videos. Put the .mp4 in /media and a poster .jpg in /posters.
// kind: "v" = vertical 9:16, "h" = horizontal 16:9
// Three groups; each project is one scrollable row. A new series goes into the "series" group.
window.GROUPS = [
  {
    id: "apps", name: "App Ads",
    projects: [
      {
        id: "hula", name: "Hula", tag: "AI video & photo effects app · 9:16 ads", accent: "#ff4d6d",
        text: "Selfie-to-viral-video ads for a mobile AI effects app.",
        clips: [
          { slug: "hula-fairy", title: "Fairy", kind: "v" },
          { slug: "hula-vampire", title: "Vampire", kind: "v" },
          { slug: "hula-boxer", title: "Boxer", kind: "v" },
          { slug: "hula-baby", title: "Baby boss", kind: "v" },
          { slug: "hula-cartoon", title: "Cartoon", kind: "v" },
          { slug: "hula-street", title: "Street style", kind: "v" }
        ]
      },
      {
        id: "prequel", name: "Prequel", tag: "AI photo & video editor · 9:16 ads", accent: "#ff9f1c",
        text: "Effect-driven creatives for an AI photo and video editor.",
        clips: [
          { slug: "prequel-1", title: "Transform into art", kind: "v" },
          { slug: "prequel-2", title: "Sunset lamp", kind: "v" },
          { slug: "prequel-3", title: "Create without limits", kind: "v" },
          { slug: "prequel-4", title: "Photo into a masterpiece", kind: "v" }
        ]
      },
      {
        id: "appads", name: "Clearer & Slate AI", tag: "AI UGC app ads · 9:16", accent: "#3b9dff",
        text: "AI content generation in a UGC style for two mobile apps.",
        clips: [
          { slug: "clearer-performers", title: "Clearer — high performers", kind: "v" },
          { slug: "clearer-barista", title: "Clearer — barista story", kind: "v" },
          { slug: "clearer-month", title: "Clearer — a month ago", kind: "v" },
          { slug: "clearer-voice", title: "Clearer — voice test", kind: "v" },
          { slug: "clearer-badnews", title: "Clearer — bad news", kind: "v" },
          { slug: "clearer-hobbies", title: "Clearer — hobbies list", kind: "v" },
          { slug: "slate-messing", title: "Slate AI — no more retakes", kind: "v" },
          { slug: "slate-creators", title: "Slate AI — creators’ tool", kind: "v" },
          { slug: "slate-viral", title: "Slate AI — going viral", kind: "v" },
          { slug: "slate-script", title: "Slate AI — no memorising", kind: "v" },
          { slug: "slate-onetake", title: "Slate AI — one take", kind: "v" },
          { slug: "slate-lavalier", title: "Slate AI — lavalier mic POV", kind: "v" }
        ]
      },
      {
        id: "higgsfield", name: "Higgsfield", tag: "Test assignment · 16:9 product video", accent: "#b7f700",
        text: "A product video for an AI website builder, made as a test assignment.",
        clips: [ { slug: "higgsfield", title: "AI website builder", kind: "h" } ]
      },
      {
        id: "syntx", name: "Syntx", tag: "Test assignments · 9:16 ads", accent: "#ff6a1f",
        text: "Two short ads for an AI video platform, made as test assignments.",
        clips: [
          { slug: "syntx-1", title: "Test assignment 1", kind: "v" },
          { slug: "syntx-2", title: "Test assignment 2", kind: "v" }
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
    id: "series", name: "Series",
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
    id: "personal", name: "Personal AI Work",
    projects: [
      {
        id: "experiments", name: "", tag: "Experiments · latest AI video", accent: "#8b5cff",
        text: "Personal projects exploring what the newest AI video tools can do.",
        start: 2,   // the row opens on this clip; earlier and later ones are reached by scrolling
        clips: [
          { slug: "own-film-characters", title: "Film characters", kind: "v" },
          { slug: "own-dragon-selfie", title: "Dragon series — selfie", kind: "v" },
          { slug: "own-mermaid", title: "Mermaid", kind: "v" },
          { slug: "own-hippogriff", title: "Hippogriff flight", kind: "v" },
          { slug: "own-venice", title: "Venice witch", kind: "v" },
          { slug: "own-witch", title: "Forest witch", kind: "v" },
          { slug: "own-throne", title: "Throne kitten", kind: "v" },
          { slug: "dragon-candle", title: "Dragon series — candle", kind: "v" },
          { slug: "dragon-street", title: "Dragon series — street", kind: "v" },
          { slug: "own-retro", title: "Retro music video", kind: "v" },
          { slug: "own-anime-edit", title: "Film and anime edit", kind: "v" },
          { slug: "own-dragon-bee", title: "Dragon series — bee costume", kind: "v" }
        ]
      }
    ]
  }
];
