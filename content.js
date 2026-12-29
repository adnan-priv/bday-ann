/* =====================================================================
   PERSONALIZE HER BIRTHDAY SITE RIGHT HERE (OPTIONAL)
   Everything already reads warmly even if you leave these blank!
   This folder is 100% independent — move or copy /bday anywhere and it works.
   ===================================================================== */
const BDAY_CONFIG = {
  herName: "Annu",                  // e.g. "Maya" — updates title, greeting & certificate
  yourName: "Adnan",                 // e.g. "Adnan" — signs your letters & certificate
  age: "19",                      // e.g. "21" — optional! Shows "sweet 21" badge on hero sticker
  birthdayDate: "March 27",             // e.g. "December 29" — optional label on welcome curtain
  footerSign: "Happy birthday, my best friend and my love."
};

/* =====================================================================
   12 INDEPENDENT PHOTO SLOTS (inside bday/photos/)
   .jpg is default; .jpeg, .png, and .webp with the same name auto-load!
   ===================================================================== */
const BDAY_PHOTOS = {
  "bday-cover": {
    file: "photos/bday-cover.jpeg",
    title: "The Birthday Girl Who Owns My Heart",
    caption: "the birthday girl who owns my whole heart",
    tag: "Cover",
    group: "cover",
    aspect: "aspect-square",
    hint: "Your #1 favorite glowing birthday portrait of her (or both of you celebrating).",
    story: "If a single photo could wish you happiness, hold every laugh we share, and quietly whisper 'I'm so insanely lucky you're mine,' it would be this one right here."
  },

  /* 4 Solo birthday girl highlights */
  "solo-01": {
    file: "photos/solo-01.jpeg",
    title: "Pure Sunshine in Human Form",
    caption: "another year prettier & brighter",
    tag: "Birthday Girl",
    group: "solo",
    aspect: "aspect-landscape",
    tilt: "-1.5deg",
    hint: "Her radiant, glowing, golden-hour smile photo.",
    story: "Every year you somehow get kinder, funnier, softer, and even harder to look away from. The world genuinely got luckier the day you arrived."
  },
  "solo-02": {
    file: "photos/solo-02.jpeg",
    title: "My Favorite Laugh on Earth",
    caption: "caught being effortlessly adorable",
    tag: "Birthday Girl",
    group: "solo",
    aspect: "aspect-portrait",
    tilt: "1.6deg",
    hint: "A candid shot of her laughing or smiling naturally.",
    story: "Loving you as a girlfriend means getting to adore your prettiest photos. Loving you as your best friend means knowing this real, mid-laugh version is unbeatable."
  },
  "solo-03": {
    file: "photos/solo-03.jpeg",
    title: "Main Character All Year Long",
    caption: "born to steal every spotlight",
    tag: "Birthday Girl",
    group: "solo",
    aspect: "aspect-portrait",
    tilt: "-1.2deg",
    hint: "Her dressed up, glowing, or celebrating a fun moment.",
    story: "Not just on your birthday — you quietly walk through every room like the best part of the afternoon. And honestly, you always are."
  },
  "solo-04": {
    file: "photos/solo-04.jpeg",
    title: "Soft, Cozy & Completely Mine to Adore",
    caption: "everyday you is my favorite view",
    tag: "Birthday Girl",
    group: "solo",
    aspect: "aspect-square",
    tilt: "1.8deg",
    hint: "A cozy, casual, sweet everyday photo of her.",
    story: "My favorite birthday tradition isn't cake or balloons — it's appreciating the gentle, unfiltered, cozy version of you that I get to love every single day."
  },

  /* 4 Couple & best-friend moments */
  "couple-01": {
    file: "photos/couple-01.jpeg",
    title: "My Best Friend & My Girl",
    caption: "still can't believe I got both in one person",
    tag: "Us Together",
    group: "couple",
    aspect: "aspect-landscape",
    tilt: "-1.4deg",
    hint: "Your favorite classic picture of the two of you together.",
    story: "Some people search their whole lives for a best friend who truly gets them. Some search for a love that feels safe and sweet. Somehow I got both wrapped inside you."
  },
  "couple-02": {
    file: "photos/couple-02.jpeg",
    title: "Zero Chill, Maximum Love",
    caption: "partners in chaos & comfort",
    tag: "Us Together",
    group: "couple",
    aspect: "aspect-square",
    tilt: "1.3deg",
    hint: "A funny, candid, or laughing-together picture of you both.",
    story: "The best romance is the one where you still laugh like idiot best friends at 1 AM. Thank you for making love feel this light and real."
  },
  "couple-03": {
    file: "photos/couple-03.jpeg",
    title: "Every Date Feels Like Home",
    caption: "ordinary days upgraded by you",
    tag: "Us Together",
    group: "couple",
    aspect: "aspect-portrait",
    tilt: "-1.6deg",
    hint: "A coffee date, dinner, mirror selfie, or cozy outing together.",
    story: "Give me a table for two, good snacks, your hand in mine, and three hours of nonstop talking — that's still my definition of luxury."
  },
  "couple-04": {
    file: "photos/couple-04.jpeg",
    title: "Favorite Place: Right Beside You",
    caption: "wherever we go, you're the view",
    tag: "Us Together",
    group: "couple",
    aspect: "aspect-landscape",
    tilt: "1.2deg",
    hint: "A sunset, trip, outdoor adventure, or sweet recent photo together.",
    story: "Here's to a hundred more horizons, shared playlists, sleepy rides home, and birthdays celebrating side by side."
  },

  /* 1 Throwback */
  "throwback-01": {
    file: "photos/throwback-01.jpeg",
    title: "A Sweet Little Throwback",
    caption: "look how far we've come together",
    tag: "Throwback",
    group: "throwback",
    aspect: "aspect-landscape",
    tilt: "-1deg",
    hint: "An older/throwback favorite photo of her or you two.",
    story: "Every version of you in the past led straight to the incredible girl I get to kiss on the forehead and celebrate today. I'm proud of every chapter you've lived."
  },

  /* 2 Letter & Finale keepsakes */
  "polaroid-gift": {
    file: "photos/polaroid-gift.jpeg",
    title: "The Best Gift I Ever Received",
    caption: "my favorite birthday present is just you",
    tag: "Keepsake",
    group: "keepsake",
    aspect: "aspect-square",
    hint: "A sweet square photo (holding hands, cute close-up, or favorite memory).",
    story: "Tucked right beside your birthday letter as a tiny promise: no matter how big the celebration gets, holding your heart gently is still my top priority."
  },
  "bday-finale": {
    file: "photos/bday-finale.jpeg",
    title: "To Every Birthday Still Ahead",
    caption: "happy birthday to my favorite person in every room",
    tag: "Closing",
    group: "keepsake",
    aspect: "aspect-wide",
    hint: "A wide, warm celebration or sunset photo to end the page on.",
    story: "Happy birthday, my love. Thank you for being my best friend, my girlfriend, my laughter, and my sweetest home."
  }
};

/* =====================================================================
   BIRTHDAY WISH UNLOCKED AFTER BLOWING OUT THE CANDLES
   ===================================================================== */
const CANDLE_WISH_MESSAGE = {
  title: "May this be your softest, happiest, brightest year yet.",
  text: "Whatever wish you just whispered to those flames — I hope life hands it to you wrapped in pink ribbon. And for everything I can personally control? I promise to keep loving you like a devoted girlfriend deserves and cheering for you like the proudest best friend on earth. Happy birthday, my heart."
};

/* =====================================================================
   MAIN BIRTHDAY LOVE LETTER (BEST FRIEND + GIRLFRIEND)
   ===================================================================== */
const BDAY_LETTER = {
  salutation: "Happy birthday, my love.",
  paragraphs: [
    "There are very few days on the calendar that genuinely deserve glitter, cake, music, and a whole speech from the heart. Today is at the very top of that list — because today is the day the universe decided to drop my favorite human being onto this planet.",
    "I think about how impossibly lucky I am almost every day. Not just because I get to call you my girlfriend — although honestly, holding your hand and loving you openly still makes me grin like a teenager — but because I get to call you my best friend too. You are the person I laugh the hardest with, the person I tell the weirdest half-baked stories to, the person whose voice calms my entire nervous system after a loud day.",
    "Loving you feels like the best of both worlds sitting quietly in the same pair of eyes. One second we're acting completely unhinged, roasting each other like lifelong siblings, turning a simple snack run into a comedy show. The next second my heart softens completely just watching you smile, tucking away every tiny detail about what makes you happy so I can keep giving it back to you.",
    "On your birthday, I want you to feel celebrated for everything — not only the radiant, breathtaking way you look when you're dressed up, but the gold-hearted kindness you carry every ordinary day. For your loyalty, your patience, your big dreams, your stubborn strength, and the softness you never let the world steal from you.",
    "Thank you for letting me love you. Thank you for being my partner, my best friend, my safe haven, and my sweetest adventure. You deserve mornings without dread, laughs that hurt your ribs, dreams that arrive right on time, and a love that makes you feel completely chosen every single day of the year — not just on your birthday.",
    "I hope when you look back on this new chapter, you remember how deeply, fiercely, gently you were adored right from day one."
  ],
  signoff: "Happy birthday, my girl. Forever cheering right beside you."
};

/* =====================================================================
   12 BALLOON POP REASONS ("GLAD YOU WERE BORN")
   ===================================================================== */
const BALLOON_REASONS = [
  { color: "#f6b5cb", label: "01", text: "Because your laugh instantly fixes even the heaviest, slowest day of my week." },
  { color: "#fce1ec", label: "02", text: "Because loving you as both my best friend AND my girlfriend feels like winning life’s lottery." },
  { color: "#f2d6b3", label: "03", text: "Because you remember tiny details about the people you love without ever making a show of it." },
  { color: "#ebb1c8", label: "04", text: "Because you make boring errands, grocery aisles, and waiting rooms genuinely fun." },
  { color: "#fbd4e2", label: "05", text: "Because your heart is impossibly soft and wildly brave at the very same time." },
  { color: "#f7e3c8", label: "06", text: "Because I love your sleepy voice, your excited voice, and your dramatic storytelling voice equally." },
  { color: "#e89db9", label: "07", text: "Because you give honest advice instead of fake comfort — and always want what’s best for me." },
  { color: "#fde8f0", label: "08", text: "Because every cute song, sunset, pink flower, and dessert somehow reminds me of you." },
  { color: "#f4c0d2", label: "09", text: "Because you turned 'us' into my favorite safe place on the entire planet." },
  { color: "#f0d4c8", label: "10", text: "Because you're hilarious without even realizing half the time — pure comedic gold." },
  { color: "#f8c9db", label: "11", text: "Because watching you chase your dreams makes me ridiculously proud every single day." },
  { color: "#e6a4bd", label: "12", text: "Because the world simply feels warmer, softer, and worth celebrating with you in it." }
];

/* =====================================================================
   4 WRAPPED DIGITAL BIRTHDAY GIFTS
   ===================================================================== */
const BIRTHDAY_GIFTS = [
  {
    id: "gift-poem",
    title: "A Birthday Poem",
    subtitle: "folded inside blush silk",
    ribbon: "rose",
    icon: "♥",
    tag: "Gift 01 · Written For You",
    body: [
      "The world spun quiet on the day you came,",
      "Soft pink morning, a gentle little flame.",
      "No fireworks shouted, no bells rang loud,",
      "Just one bright soul beneath an ordinary cloud.",
      "",
      "Then years walked gently and handed you to me —",
      "My wildest laugh, my calmest company.",
      "My best friend first, the one who knew my heart,",
      "And then the love I’ve treasured from the start.",
      "",
      "So make a wish while candle smoke floats high,",
      "May joy chase every shadow from your sky.",
      "If life gives gifts, I’ve already had the best:",
      "Your hand in mine, and you upon my chest."
    ],
    isPoem: true
  },
  {
    id: "gift-itinerary",
    title: "Official Birthday Pass",
    subtitle: "zero chores allowed today",
    ribbon: "gold",
    icon: "✦",
    tag: "Gift 02 · All-Day Privilege",
    body: [
      "• Morning: Slow start, warm drink, zero rushing, sweet birthday hugs.",
      "• Afternoon: Doing literally whatever makes your eyes sparkle — window shopping, iced coffee, sunset walk, or total cozy blanket mode.",
      "• Evening: Your favorite dinner, cake slice #1 (and #2), ridiculous laughter, and holding hands under the lights.",
      "• Night: Falling asleep knowing you are loved endlessly as my best friend and my girl."
    ]
  },
  {
    id: "gift-promise",
    title: "A Promise for Your New Year",
    subtitle: "sealed with steady devotion",
    ribbon: "pearl",
    icon: "✿",
    tag: "Gift 03 · My Birthday Vow",
    body: [
      "For this whole new year of your life, I promise to listen closely even when life gets busy, to hype up every small win like it’s a championship trophy, and to never take the privilege of loving you for granted.",
      "When you’re glowing, I’ll admire you out loud. When you’re tired or doubtful, I’ll sit gently beside you and remind you who you are until you believe it again."
    ]
  },
  {
    id: "gift-cert",
    title: "Royal Certificate",
    subtitle: "officially stamped & permanent",
    ribbon: "rose",
    icon: "♛",
    tag: "Gift 04 · Official Document",
    isCert: true,
    body: [
      "This officially certifies that the birthday girl holds permanent, non-expiring status as:",
      "① Best Friend of the Century",
      "② Most Adored Girlfriend in the Known Universe",
      "③ Undefeated Champion of Stealing My Heart Daily",
      "Signed with love, loyalty, snacks, and way too many kisses."
    ]
  }
];

/* =====================================================================
   BUILD YOUR DREAM BIRTHDAY DATE OPTIONS
   ===================================================================== */
const DATE_CATEGORIES = [
  {
    key: "dinner",
    label: "1. Birthday Dinner Vibe",
    options: ["Cozy candlelit pasta / dinner", "Favorite comfort street food feast", "Cute aesthetic cafe brunch", "Homemade dinner + fairy lights"]
  },
  {
    key: "sweet",
    label: "2. Cake & Sweet Treat",
    options: ["Pink strawberry / vanilla cake", "Rich chocolate lava cake", "Iced matcha + pastries", "Ice cream walk after sunset"]
  },
  {
    key: "activity",
    label: "3. Main Adventure",
    options: ["Golden-hour walk & photos", "Arcade / bowling / silly fun", "Scenic evening drive + playlist", "Shopping spree & bookstore date"]
  },
  {
    key: "ending",
    label: "4. Cozy Ending",
    options: ["Movie marathon under blankets", "Stargazing & late-night talks", "Slow dancing in the room", "Re-reading cute memories together"]
  }
];

/* =====================================================================
   CLOSING NEW-YEAR TOAST
   ===================================================================== */
const CLOSING_TOAST = {
  salutation: "Here’s to you, birthday girl.",
  paragraphs: [
    "Raise an imaginary glass (or a real iced coffee!) to another year of you being astonishingly, wonderfully yourself. May your new year hold gentler mornings, bolder dreams, softer landings, louder laughs, unexpected blessings, and zero moments where you ever forget how deeply you’re loved.",
    "Thank you for walking beside me as my best friend when life gets messy and holding my heart as my girlfriend when it gets quiet. Celebrating your birthday is honestly one of my favorite days of the entire year.",
    "Now go build your custom date ticket above if you haven’t yet, blow out the candles one more time just for fun, and send me a text so I can come spoil you properly."
  ],
  signoff: "Happy birthday, always and completely yours."
};
