// Week 2 · Christmas, 21–27 December 2026 (no gym)
export default {
  storageKey: "we2-done",
  defaultSession: "run-1",

  days: [
    { day: "Mon", date: "21", label: "Rest" },
    { day: "Tue", date: "22", label: "Tempo", session: "run-1" },
    { day: "Wed", date: "23", label: "Home", session: "home", optional: true },
    { day: "Thu", date: "24", label: "Rest" },
    { day: "Fri", date: "25", label: "Xmas" },
    { day: "Sat", date: "26", label: "Long run", session: "run-2" },
    { day: "Sun", date: "27", label: "Rest" },
  ],

  sessions: {
    "run-1": {
      type: "run",
      title: "Run 1 · Tempo intervals",
      meta: "Tuesday 22 · about 37 min, plus 8 min of sprints for him",
      timeline: [
        { kind: "easy", min: 10, label: "10 easy" },
        { kind: "hard", min: 5, label: "5" },
        { kind: "easy", min: 2 },
        { kind: "hard", min: 5, label: "5" },
        { kind: "easy", min: 2 },
        { kind: "hard", min: 5, label: "5" },
        { kind: "easy", min: 8, label: "8 easy" },
        { kind: "extra", min: 8, label: "Him" },
      ],
      steps: [
        { title: "10 min easy", text: "Together, at conversational pace." },
        {
          title: "3 × 5 min tempo, 2 min easy jog between",
          text: "Tempo is 6–7 out of 10: breathing hard but steady, you can say a short sentence. Not a sprint: the third repeat should be as fast as the first. Run it out-and-back at your own pace and turn round at 2 min 30: you both arrive back at the start together.",
        },
        { title: "8 min easy", text: "Cool down together." },
        {
          title: "Him: 8 min football block",
          text: "6 × 30 m sprints, walk back. Then 4 × backpedal 5 m, turn, sprint 15 m. She can stretch or join for a few strides.",
        },
      ],
      note: {
        lead: "If 5 minutes of tempo is too long for her yet:",
        text: "4 × 3 min with 2 min easy. Longer than last week's 1-minute efforts on purpose: this is the steady, comfortably hard pace that a 10 km and a football match both run on.",
      },
    },

    home: {
      type: "gym",
      title: "Home circuit · optional",
      meta: "Wednesday 23 · about 15 min · no equipment · 3 rounds, 60 s rest between rounds",
      exercises: [
        {
          name: "Glute bridge",
          sets: "3 rounds",
          him: "15",
          her: "single-leg, 8 each side",
          cue: "Feet flat, push through the heels, squeeze 1 s at the top, ribs down. Her: one foot off the floor, hips stay level.",
        },
        {
          name: "Reverse lunge",
          sets: "3 rounds",
          him: "10 each leg",
          her: "10 each leg",
          cue: "Step back, back knee lowers straight down, front heel stays down. Slight forward lean works the glutes more.",
        },
        {
          name: "Push-up",
          sets: "3 rounds",
          him: "12",
          her: "8, hands on a sofa if needed",
          cue: "Body in one line from head to heels, elbows about 45° from the body.",
        },
        {
          name: "Side plank",
          sets: "3 rounds",
          him: "30 s each side",
          her: "20–30 s each side",
          cue: "Elbow under the shoulder, hips high, body in a straight line.",
        },
        {
          name: "Finisher",
          sets: "2 sets only, after the rounds",
          him: "Nordic curl × 4",
          her: "Single-leg RDL × 10 each leg",
          cue: "Him: feet under a sofa or she holds your ankles; lower as slowly as you can, catch with your hands. It was skipped in the gym and it protects the hamstrings for football. Her: hinge on one leg, back flat, free leg straight behind, stand up by squeezing the glute.",
        },
      ],
    },

    "run-2": {
      type: "run",
      title: "Run 2 · Long easy run",
      meta: "Saturday 26 · 45–50 min · her pace leads",
      timeline: [
        { kind: "easy", min: 47, label: "45–50 min easy" },
        { kind: "hard", min: 4 },
        { kind: "extra", min: 5, label: "stretch" },
      ],
      steps: [
        {
          title: "45–50 min easy",
          text: "Her conversational pace: full sentences. Go up from last Saturday's 40–45 only if that run felt comfortable all the way and nothing hurt the next day. Otherwise repeat 40–45.",
        },
        { title: "4 × 15 s strides", text: "Smooth build to about 85 % of top speed, walk back." },
        { title: "5 min stretching", text: "Calves, hamstrings, hip flexors." },
      ],
      note: {
        lead: "Boxing Day morning works well:",
        text: "legs are rested after two days off. Him: for more volume, run 10–15 min alone before meeting her, not faster during.",
      },
    },
  },
};
