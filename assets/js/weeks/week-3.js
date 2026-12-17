// Week 3 · 28 December 2026 – 3 January 2027
// Gym weights are the start weights found in week 1 (see log/baseline.md).
export default {
  storageKey: "we3-done",
  defaultSession: "gym-a",

  days: [
    { day: "Mon", date: "28", label: "Gym A", session: "gym-a" },
    { day: "Tue", date: "29", label: "Fartlek", session: "run-1" },
    { day: "Wed", date: "30", label: "Rest" },
    { day: "Thu", date: "31", label: "Gym B", session: "gym-b" },
    { day: "Fri", date: "1", label: "Rest" },
    { day: "Sat", date: "2", label: "Long run", session: "run-2" },
    { day: "Sun", date: "3", label: "Rest" },
  ],

  sessions: {
    "gym-a": {
      type: "gym",
      title: "Gym A · Full body",
      meta: "Monday 28 · about 60 min · start weights from week 1",
      exercises: [
        {
          name: "Leg press",
          sets: "3 × 10 · rest 2 min",
          him: "118",
          her: "109",
          cue: "Seat close so the knees reach 90°. Feet shoulder-width mid-plate, lower back glued to the pad, no knee lockout. Him: 118 is probably light; if set 1 leaves 4+ reps, use 125 for sets 2 and 3.",
        },
        {
          name: "Chest press (converging)",
          sets: "3 × 10 · rest 90 s",
          him: "32",
          her: "11",
          cue: "Handles position 2. Handles at mid-chest, shoulder blades pulled back into the seat. Him: start here even if it feels light, 36 was too heavy last time.",
        },
        {
          name: "Lat pulldown (diverging)",
          sets: "3 × 10 · rest 90 s",
          him: "52",
          her: "29",
          cue: "Pull to the top of the chest, elbows down and slightly back, lean back only a little.",
        },
        {
          name: "Seated row",
          sets: "3 × 10 · rest 90 s",
          him: "45 · seat 7",
          her: "18 · seat 5",
          cue: "Chest on the pad, squeeze the shoulder blades together, 1 s pause.",
        },
        {
          name: "Shoulder press (converging)",
          sets: "2 × 10 · rest 90 s",
          him: "34",
          her: "9, or 7 × 15",
          cue: "Seat so handles start at shoulder level; stop just before lockout. Her: 11 was too heavy and 7 too light. No 9 on the stack? Use 7 for 15 reps with 3 s on the way down.",
        },
        {
          name: "Pallof press (cable)",
          isNew: true,
          sets: "3 × 10 each side · rest 45 s",
          him: "10–15",
          her: "5–7.5",
          cue: "First time: start at the low end. Side-on to the cable at chest height, press straight out, hold 2 s without the torso turning.",
        },
        {
          name: "Abdominal machine",
          sets: "2 × 12 · rest 60 s",
          him: "27",
          her: "16",
          cue: "Curl the ribs towards the hips and breathe out, slow on the way back. If it is taken: plank 3 × 30–45 s.",
        },
      ],
    },

    "gym-b": {
      type: "gym",
      title: "Gym B · Lower body",
      meta: "Thursday 31 · about 65–70 min · go in the morning, or move to Wednesday 30",
      exercises: [
        {
          name: "Hip thrust",
          sets: "4 × 10 · rest 2 min",
          him: "80",
          her: "30 → 35 when clean",
          cue: "Pad just under the shoulder blades, chin tucked, shins vertical at the top, 1 s squeeze, ribs down. Her: film one set from the side; 35 only once every lockout looks clean.",
        },
        {
          name: "Hack squat",
          sets: "Him 4 × 8 · her 3 × 10 · rest 2–2.5 min",
          him: "80",
          her: "40",
          cue: "Her: feet higher and wider (glutes). Him: feet mid-plate (quads). Depth as long as the lower back stays on the pad.",
        },
        {
          name: "Smith split squat",
          isNew: true,
          sets: "3 × 8 each leg · rest 90 s",
          him: "bar + 10 per side",
          her: "empty bar or bodyweight",
          cue: "Long stance, back knee straight down, slight forward lean for more glute. All reps one leg, then switch. Smith taken: reverse lunges, him with 14–16 kg dumbbells, her bodyweight.",
        },
        {
          name: "Prone leg curl",
          sets: "3 × 10 · rest 90 s",
          him: "36",
          her: "16",
          cue: "Hips pressed into the pad, full range, 2 s on the way down. Her: if the last set drops below 8 reps, one pin down for it.",
        },
        {
          name: "Hip abduction (outer thigh)",
          sets: "3 × 15 · rest 60 s",
          him: "90 lb · 41 kg",
          her: "80 lb · 36 kg",
          cue: "Lean slightly forward, hold 1 s at the widest point: upper glutes.",
        },
        {
          name: "Hip adduction (inner thigh)",
          sets: "2 × 15 · rest 60 s",
          him: "80 lb · 36 kg",
          her: "70 lb · 32 kg",
          cue: "Controlled both ways, 1 s squeeze when the pads meet, no bouncing at the open end.",
        },
        {
          name: "Calf raise",
          sets: "3 × 12 · rest 60 s",
          him: "calf machine, or 32 per hand",
          her: "10 per hand",
          cue: "Full stretch at the bottom, 1 s at the top. Him: grip gives out before calves with 32 kg dumbbells; use a calf machine or the leg press (start around 100) if free. Three sets this time.",
        },
        {
          name: "Finisher",
          isNew: true,
          sets: "2 sets · rest 90 s",
          him: "Nordic curl × 4",
          her: "Glute extension 27 × 12",
          cue: "Him: she holds your ankles, lower as slowly as possible, catch with your hands; 2 × 5 if you did them over Christmas. Her: glute extension machine, squeeze at the top, no arching the lower back.",
        },
      ],
    },

    "run-1": {
      type: "run",
      title: "Run 1 · Fartlek together",
      meta: "Tuesday 29 · about 40 min · strong parts now 90 s",
      timeline: [
        { kind: "easy", min: 10, label: "10 easy" },
        { kind: "hard", min: 21, label: "6 × (1:30 strong / 2 easy)" },
        { kind: "easy", min: 8, label: "8 easy" },
        { kind: "extra", min: 10, label: "Him: sprints" },
      ],
      steps: [
        { title: "10 min easy", text: "Together, at conversational pace." },
        {
          title: "6 × 1 min 30 strong / 2 min easy",
          text: "Strong is 7–8 out of 10: three or four words at a time. Loop or out-and-back: each runs the strong part at their own effort, the faster one turns back to rejoin on the easy part.",
        },
        { title: "8 min easy", text: "Cool down together." },
        { title: "Him: 10 min football block", text: "6 × 20 m sprints from standing, walk back. Then 4 × 10-5-10 shuttles, 90 s rest." },
      ],
      note: {
        lead: "If 90 seconds is too long for her yet:",
        text: "keep 1 min strong as in week 1, but do 7 repeats.",
      },
    },

    "run-2": {
      type: "run",
      title: "Run 2 · Long easy run",
      meta: "Saturday 2 January · about 50 min · her pace leads",
      timeline: [
        { kind: "easy", min: 50, label: "50 min easy" },
        { kind: "hard", min: 4 },
        { kind: "extra", min: 5, label: "stretch" },
      ],
      steps: [
        {
          title: "50 min easy",
          text: "Her conversational pace: full sentences. Only if Boxing Day's 45–50 min felt comfortable; otherwise repeat 45 min.",
        },
        { title: "4 × 15 s strides", text: "Smooth build to about 85 % of top speed, walk back." },
        { title: "5 min stretching", text: "Calves, hamstrings, hip flexors." },
      ],
      note: {
        lead: "Heavy legs from Thursday?",
        text: "Normal for the first 10 minutes; keep it slow and it usually clears. Him: for more volume, add 10–15 min alone before, not speed during.",
      },
    },
  },
};
