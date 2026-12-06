/*
  ─────────────────────────────────────────────────────────────
  EVERYTHING ON THE SITE LIVES IN THIS FILE.
  To add a new piece: copy one { ... } block in `work`, paste it
  where you want it in the list, and change the text and file paths.
  Put new files in assets/audio, assets/video, assets/scores or assets/img.
  ─────────────────────────────────────────────────────────────
*/
window.SITE = {
  name: "Vincent Liu",
  nameZh: "刘赫咺",
  tagline: "I compose, I design and I create.",
  email: "vinnylaudio@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/hexuan-liu-aa4a263a7/" }
  ],
  facts: [
    ["Discipline", "Composer, sound designer, arranger"],
    ["Plays", "Bass, piano, guitar, guqin"],
    ["Studied", "Berklee College of Music"],
    ["From", "Shanghai, China"]
  ],
  heroPhoto: "assets/img/photo-2.jpg",
  // The small grey lines beside the tagline on the landing page.
  heroMeta: ["Composer · Sound designer", "Bass, piano, guitar, guqin", "Shanghai → Berklee"],

  // category: the group used by the Work filter (Game, Film, Arrangement, Advertising, Electronic, or a new one)
  // type: "audio" | "video" | "score" | "soon"
  work: [
    {
      title: "Morpheus",
      category: "Arrangement",
      kind: "R&B / Soul arrangement",
      type: "audio",
      tracks: [{ src: "assets/audio/morpheus.m4a", length: "4:06" }],
      note: "Ensemble arrangement for guitar, electric piano, bass and drums, with the full mix down to a stereo master.",
      scores: ["assets/scores/morpheus-1.jpg", "assets/scores/morpheus-2.jpg"]
    },
    {
      title: "Phantom Blade Zero",
      category: "Game",
      kind: "Game sound redesign",
      type: "video",
      video: "assets/video/phantom-blade-zero.mp4",
      length: "0:34",
      note: "All sound effects and ambience rebuilt from scratch for gameplay footage."
    },
    {
      title: "BackThere",
      category: "Game",
      kind: "Interactive music · Wwise + Unity",
      type: "audio",
      tracks: [{ src: "assets/audio/backthere.m4a", length: "2:11" }],
      note: "Game jam project (2026). Composer, sound designer and audio engineer; music and sound integrated into Unity through Wwise."
    },
    {
      title: "Dawn",
      category: "Game",
      kind: "Orchestral game scoring",
      type: "score",
      note: "“I. Dawn”, the first movement of an orchestral game cue for winds, brass, percussion and strings.",
      scores: ["assets/scores/dawn-1.jpg", "assets/scores/dawn-2.jpg"]
    },
    {
      title: "丸の内サディスティック",
      category: "Arrangement",
      kind: "Live band & vocal arrangement",
      type: "audio",
      tracks: [{ src: "assets/audio/marunouchi.m4a", length: "3:45" }],
      note: "Arrangement for lead voice, two altos, horn section, two guitars, piano, bass and drums.",
      scores: ["assets/scores/marunouchi-1.jpg", "assets/scores/marunouchi-2.jpg"]
    },
    {
      title: "Narcolepsy",
      category: "Electronic",
      kind: "Underscore",
      type: "audio",
      tracks: [{ src: "assets/audio/narcolepsy.mp3", length: "3:05" }],
      note: "Atmospheric underscore."
    },
    {
      title: "MacBook",
      category: "Advertising",
      kind: "Music for advertising",
      type: "video",
      video: "assets/video/macbook-ad.mp4",
      length: "0:59",
      note: "Original music for an Apple MacBook commercial (spec piece)."
    },
    {
      title: "Moonsteps",
      category: "Game",
      kind: "Interactive game music",
      type: "audio",
      tracks: [
        { label: "Start menu", src: "assets/audio/moonsteps-start.mp3", length: "1:28" },
        { label: "Character selection", src: "assets/audio/moonsteps-select.mp3", length: "2:51" }
      ],
      note: "Menu music for a game: a start-menu loop and a character-selection track."
    },
    {
      title: "Down",
      category: "Electronic",
      kind: "Electronic",
      type: "audio",
      tracks: [{ src: "assets/audio/down.m4a", length: "1:57" }],
      note: "Electronic production."
    },
    // Pieces marked "soon" sit at the bottom until their media is ready.
    {
      title: "Batman",
      category: "Film",
      kind: "Sound redesign · film scene",
      type: "soon",
      note: "Scene sound redesign for film."
    },
    {
      title: "Batman",
      category: "Film",
      kind: "Film score",
      type: "soon",
      note: "Original score to picture."
    }
  ],

  // Scores section. "listen" names the Work piece whose recording plays from the reader.
  scores: [
    { title: "Morpheus", sub: "Ensemble · guitar, e-piano, bass, drums", totalPages: 11, listen: "Morpheus",
      pages: ["assets/scores/morpheus-1.jpg", "assets/scores/morpheus-2.jpg", "assets/scores/morpheus-3.jpg", "assets/scores/morpheus-4.jpg"] },
    { title: "I. Dawn", sub: "Orchestral · winds, brass, percussion, strings", totalPages: 17,
      pages: ["assets/scores/dawn-1.jpg", "assets/scores/dawn-2.jpg", "assets/scores/dawn-3.jpg", "assets/scores/dawn-4.jpg"] },
    { title: "丸の内サディスティック", sub: "Band & vocal · 11 parts", totalPages: 11, listen: "丸の内サディスティック",
      pages: ["assets/scores/marunouchi-1.jpg", "assets/scores/marunouchi-2.jpg", "assets/scores/marunouchi-3.jpg", "assets/scores/marunouchi-4.jpg"] },
    { title: "造物", sub: "Vocal & background-vocal writing", totalPages: 11,
      pages: ["assets/scores/zaowu-1.jpg", "assets/scores/zaowu-2.jpg", "assets/scores/zaowu-3.jpg", "assets/scores/zaowu-4.jpg"] }
  ],

  bio: [
    "Vincent Liu (刘赫咺) is a composer, sound designer and multi-instrumentalist from Shanghai, China, playing bass, piano, guitar and guqin.",
    "At Berklee College of Music he studied Contemporary Writing and Production alongside Games and Interactive Music. His writing moves between jazz, R&B and fusion and cinematic orchestral music, often blending genres and cultural backgrounds.",
    "He is drawn to how music tells stories, carries emotion and builds immersive worlds. In games, he scores and implements audio with middleware (Wwise into Unity) and works with C#.",
    "Away from the studio: sport, cooking and travel."
  ],
  photos: ["assets/img/photo-5.jpg", "assets/img/photo-3.jpg", "assets/img/photo-4.jpg", "assets/img/photo-1.jpg"],

  credits: [
    { project: "BackThere", who: "Independent team, game jam", role: "Composer, sound designer, audio engineer", year: "2026" },
    { project: "Inbound", who: "Trson Swetnam", role: "Mastering engineer", year: "TBA" }
  ],
  education: [
    { project: "Berklee College of Music", who: "Contemporary Writing and Production", role: "Games and Interactive Music", year: "" }
  ]
};
