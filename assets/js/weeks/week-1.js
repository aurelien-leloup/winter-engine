// Week 1 · 14–20 December 2026
export default {
  storageKey: "we1-done",
  defaultSession: "gym-a",

  days: [
    { day: "Mon", date: "14", label: "Gym A", session: "gym-a" },
    { day: "Tue", date: "15", label: "Fartlek", session: "run-1" },
    { day: "Wed", date: "16", label: "Rest" },
    { day: "Thu", date: "17", label: "Gym B", session: "gym-b" },
    { day: "Fri", date: "18", label: "Rest" },
    { day: "Sat", date: "19", label: "Long run", session: "run-2" },
    { day: "Sun", date: "20", label: "Rest" },
  ],

  sessions: {
    "gym-a": {
      type: "gym",
      title: "Gym A · Full body",
      meta: "Monday 14 · about 60 min",
      exercises: [
        {
          name: "Leg press",
          sets: "3 × 10 · rest 2 min",
          him: "100–140 added",
          her: "30–50 added",
          cue: "Feet shoulder-width mid-plate, knees to about 90°, lower back glued to the pad, no knee lockout.",
        },
        {
          name: "Chest press machine",
          sets: "3 × 10 · rest 90 s",
          him: "50–65",
          her: "15–20",
          cue: "Handles at mid-chest, shoulder blades pulled back into the seat.",
        },
        {
          name: "Lat pulldown",
          sets: "3 × 10 · rest 90 s",
          him: "55–70",
          her: "25–30",
          cue: "Pull to the top of the chest, elbows down and slightly back, lean back no more than a little.",
        },
        {
          name: "Seated row",
          sets: "3 × 10 · rest 90 s",
          him: "55–70",
          her: "20–30",
          cue: "Chest on the pad, squeeze the shoulder blades together, 1 s pause.",
        },
        {
          name: "Shoulder press machine",
          sets: "2 × 10 · rest 90 s",
          him: "30–40",
          her: "7.5–12.5",
          cue: "Seat so handles start at shoulder level; stop just before lockout.",
        },
        {
          name: "Pallof press (cable)",
          sets: "3 × 10 each side · rest 45 s",
          him: "10–15",
          her: "5–7.5",
          cue: "Side-on to the cable at chest height, press straight out, hold 2 s without twisting. Anti-rotation core for contact and running posture.",
        },
        {
          name: "Plank",
          sets: "3 × 30–45 s · rest 45 s",
          him: "bodyweight",
          her: "bodyweight",
          cue: "Elbows under shoulders, squeeze glutes, ribs down.",
        },
      ],
    },

    "gym-b": {
      type: "gym",
      title: "Gym B · Lower body",
      meta: "Thursday 17 · about 65 min · glutes for her, leg strength for him",
      exercises: [
        {
          name: "Hip thrust (machine or Smith)",
          sets: "4 × 10 · rest 2 min",
          him: "80–110 added",
          her: "30–40 added",
          cue: "Pad just under the shoulder blades, chin tucked, shins vertical at the top. Drive through heels, squeeze 1 s, ribs down.",
        },
        {
          name: "Hack squat (or leg press)",
          sets: "Him 4 × 8 · her 3 × 10 · rest 2–2.5 min",
          him: "60–80 added",
          her: "empty → +20",
          cue: "Her: feet higher and wider (glutes). Him: feet mid-plate (quads). Depth as long as the lower back stays on the pad.",
        },
        {
          name: "Smith split squat",
          sets: "3 × 8 each leg · rest 90 s",
          him: "bar + 10–20 per side",
          her: "empty bar or bodyweight",
          cue: "Long stance, back knee straight down, slight forward lean for more glute. All reps one leg, then switch.",
        },
        {
          name: "Seated leg curl",
          sets: "3 × 10 · rest 90 s",
          him: "40–55",
          her: "15–25",
          cue: "Full range, 2 s on the way back. Hamstrings are football's number-one injury spot.",
        },
        {
          name: "Hip abduction machine",
          sets: "3 × 15 · rest 60 s",
          him: "50–70",
          her: "25–40",
          cue: "Lean slightly forward, hold 1 s at the widest point: upper glutes.",
        },
        {
          name: "Standing calf raise",
          sets: "3 × 12 · rest 60 s",
          him: "70–100",
          her: "30–50",
          cue: "Full stretch at the bottom, 1 s at the top, slow down. Calves and Achilles carry every run.",
        },
        {
          name: "Finisher",
          sets: "2 sets · rest 90 s",
          him: "Nordic curl × 4",
          her: "Back extension × 12",
          cue: "Him: kneel, she holds your ankles, lower as slowly as possible, catch with hands. Only 2 × 4 this week. Her: 45° bench, hips above the pad, squeeze glutes up to a straight line, bodyweight.",
        },
      ],
    },

    "run-1": {
      type: "run",
      title: "Run 1 · Fartlek together",
      meta: "Tuesday 15 · 35–40 min, all by the watch",
      timeline: [
        { kind: "easy", min: 10, label: "10 easy" },
        { kind: "hard", min: 18, label: "6 × (1 strong / 2 easy)" },
        { kind: "easy", min: 8, label: "8 easy" },
        { kind: "extra", min: 10, label: "Him: sprints" },
      ],
      steps: [
        { title: "10 min easy", text: "Together, at conversational pace." },
        {
          title: "6 × 1 min strong / 2 min easy",
          text: "Strong is 7–8 out of 10: you can say three or four words. Use a loop or out-and-back; each runs the strong minute at their own effort, the faster one turns back to rejoin on the easy minutes.",
        },
        { title: "8 min easy", text: "Cool down together." },
        {
          title: "Him: 10 min football block",
          text: "6 × 20 m sprints from standing, walk back. Then 4 × 10-5-10 shuttles, 90 s rest. She can join the sprints at about 80 % or stretch.",
        },
      ],
      note: {
        lead: "If 35 min of running is too much for her yet:",
        text: "walk-jog the easy minutes and do 4 repeats instead of 6.",
      },
    },

    "run-2": {
      type: "run",
      title: "Run 2 · Long easy run",
      meta: "Saturday 19 · 40–45 min · her pace leads",
      timeline: [
        { kind: "easy", min: 42, label: "40–45 min easy" },
        { kind: "hard", min: 4 },
        { kind: "extra", min: 5, label: "stretch" },
      ],
      steps: [
        {
          title: "40–45 min easy",
          text: "Her conversational pace: full sentences. 30–35 min is fine if that is her limit today; duration builds the base, not speed.",
        },
        { title: "4 × 15 s strides", text: "Smooth build to about 85 % of top speed, walk back." },
        { title: "5 min stretching", text: "Calves, hamstrings, hip flexors." },
      ],
      note: {
        lead: "Him:",
        text: "this pace should feel easy, which is the point. For more volume, add 10–15 min alone before meeting her, not speed during.",
      },
    },
  },
};
