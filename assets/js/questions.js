(function () {
  const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=78`;

  window.QUIZ_QUESTIONS = [
    {
      id: "first_scene",
      tag: "Main Character",
      title: "Your opening scene starts here. Pick the frame.",
      subtitle: "No overthinking. Choose the image that feels like your inner movie.",
      options: [
        { id: "gallery", label: "Silent gallery glow", image: img("photo-1497366754035-f200968a6e72"), scores: { "Black": 3, "White/Cream": 1 }, traits: { minimalist: 2, edgy: 2, luxury: 1 }, aesthetic: "Dark Feminine" },
        { id: "sunlit", label: "Sunlit linen morning", image: img("photo-1500530855697-b586d89ba3ee"), scores: { "Beige/Tan": 3, "White/Cream": 2 }, traits: { minimalist: 2, casual: 1, feminine: 1 }, aesthetic: "Clean Girl Energy" },
        { id: "mirror", label: "Mirror selfie sparkle", image: img("photo-1529139574466-a303027c1d8b"), scores: { "Pink": 3, "White/Cream": 1 }, traits: { bold: 2, feminine: 3 }, aesthetic: "Coquette Energy" },
        { id: "bookstore", label: "Bookstore after rain", image: img("photo-1512820790803-83ca734da794"), scores: { "Brown": 3, "Black": 1 }, traits: { casual: 2, luxury: 1 }, aesthetic: "Old Money Chic" }
      ]
    },
    {
      id: "outfit_day",
      tag: "Outfit Check",
      title: "You have ten minutes to get ready. What outfit wins?",
      subtitle: "The one you would actually wear when you want compliments.",
      options: [
        { id: "blazer", label: "Sharp blazer and boots", image: img("photo-1539109136881-3be0616acf4b"), scores: { "Black": 4 }, traits: { edgy: 2, luxury: 2, minimalist: 1 }, aesthetic: "Dark Feminine" },
        { id: "cream", label: "Cream layers and gold", image: img("photo-1487222477894-8943e31ef7b2"), scores: { "White/Cream": 3, "Beige/Tan": 2 }, traits: { minimalist: 2, luxury: 1 }, aesthetic: "Soft Luxury Minimalist" },
        { id: "denim", label: "Denim, tee, easy cool", image: img("photo-1515886657613-9f3515b0c78f"), scores: { "Brown": 2, "Beige/Tan": 1 }, traits: { casual: 3, bold: 1 }, aesthetic: "Pinterest Neutral Core" },
        { id: "ribbon", label: "Mini dress and bow detail", image: img("photo-1517841905240-472988babdf9"), scores: { "Pink": 4 }, traits: { feminine: 3, bold: 1 }, aesthetic: "Coquette Energy" }
      ]
    },
    {
      id: "cafe",
      tag: "Cafe Energy",
      title: "Pick the cafe table you are posting first.",
      subtitle: "Latte not included, but the aura is.",
      options: [
        { id: "marble", label: "Marble table, tiny pastry", image: img("photo-1442512595331-e89e73853f31"), scores: { "White/Cream": 3, "Beige/Tan": 2 }, traits: { luxury: 2, minimalist: 2 }, aesthetic: "Soft Luxury Minimalist" },
        { id: "moody", label: "Moody corner booth", image: img("photo-1554118811-1e0d58224f24"), scores: { "Black": 3, "Brown": 2 }, traits: { edgy: 2, casual: 1 }, aesthetic: "Dark Feminine" },
        { id: "pinkcake", label: "Pink cake, cute plate", image: img("photo-1488477181946-6428a0291777"), scores: { "Pink": 4 }, traits: { feminine: 3, bold: 1 }, aesthetic: "Coquette Energy" },
        { id: "wood", label: "Warm wood and journaling", image: img("photo-1501339847302-ac426a4a7cbb"), scores: { "Brown": 3, "Beige/Tan": 1 }, traits: { casual: 2, minimalist: 1 }, aesthetic: "Pinterest Neutral Core" }
      ]
    },
    {
      id: "room",
      tag: "Room Aesthetic",
      title: "Which room would fix your life immediately?",
      subtitle: "Choose the one that makes your nervous system unclench.",
      options: [
        { id: "minimal_room", label: "Cloud bed, clean surfaces", image: img("photo-1616486338812-3dadae4b4ace"), scores: { "White/Cream": 4 }, traits: { minimalist: 3, luxury: 1 }, aesthetic: "Clean Girl Energy" },
        { id: "vintage_room", label: "Vintage lamp, brown books", image: img("photo-1505693416388-ac5ce068fe85"), scores: { "Brown": 4 }, traits: { luxury: 2, casual: 1 }, aesthetic: "Old Money Chic" },
        { id: "pink_room", label: "Vanity, florals, gloss", image: img("photo-1524758631624-e2822e304c36"), scores: { "Pink": 3, "White/Cream": 1 }, traits: { feminine: 3 }, aesthetic: "Coquette Energy" },
        { id: "black_room", label: "Black accents, city view", image: img("photo-1618221195710-dd6b41faaea6"), scores: { "Black": 4 }, traits: { edgy: 3, minimalist: 1 }, aesthetic: "Dark Feminine" }
      ]
    },
    {
      id: "vacation",
      tag: "Vacation Plot",
      title: "Your spontaneous weekend trip is...",
      subtitle: "Pick where your camera roll wants to go.",
      options: [
        { id: "paris", label: "Paris museums and espresso", image: img("photo-1502602898657-3e91760cbb34"), scores: { "Black": 2, "White/Cream": 2 }, traits: { luxury: 3, minimalist: 1 }, aesthetic: "Old Money Chic" },
        { id: "amalfi", label: "Lemon trees and linen", image: img("photo-1533105079780-92b9be482077"), scores: { "Beige/Tan": 4 }, traits: { casual: 1, luxury: 2, feminine: 1 }, aesthetic: "Soft Luxury Minimalist" },
        { id: "nyc", label: "Night skyline and heels", image: img("photo-1485871981521-5b1fd3805eee"), scores: { "Black": 4 }, traits: { edgy: 3, bold: 1 }, aesthetic: "Dark Feminine" },
        { id: "cottage", label: "Countryside picnic fantasy", image: img("photo-1500534314209-a25ddb2bd429"), scores: { "Pink": 2, "Brown": 2 }, traits: { feminine: 2, casual: 2 }, aesthetic: "Coquette Energy" }
      ]
    },
    {
      id: "jewelry",
      tag: "Tiny Details",
      title: "Choose the jewelry stack that says the most with the least.",
      subtitle: "This is a very serious science, obviously.",
      options: [
        { id: "gold", label: "Gold hoops and watch", image: img("photo-1515562141207-7a88fb7ce338"), scores: { "Beige/Tan": 2, "Brown": 2 }, traits: { luxury: 2, minimalist: 1 }, aesthetic: "Old Money Chic" },
        { id: "silver", label: "Silver rings, sharp edges", image: img("photo-1605100804763-247f67b3557e"), scores: { "Black": 3, "White/Cream": 1 }, traits: { edgy: 2, bold: 1 }, aesthetic: "Dark Feminine" },
        { id: "pearls", label: "Pearls and soft shine", image: img("photo-1535632066927-ab7c9ab60908"), scores: { "White/Cream": 3, "Pink": 1 }, traits: { feminine: 2, luxury: 2 }, aesthetic: "Soft Luxury Minimalist" },
        { id: "charms", label: "Charms and playful color", image: img("photo-1617038220319-276d3cfab638"), scores: { "Pink": 3 }, traits: { bold: 2, feminine: 2 }, aesthetic: "Coquette Energy" }
      ]
    },
    {
      id: "nails",
      tag: "Nail Appointment",
      title: "The nail tech asks what we are doing. You say...",
      subtitle: "A tiny choice with massive main character implications.",
      options: [
        { id: "french", label: "Soft French manicure", image: img("photo-1604654894610-df63bc536371"), scores: { "White/Cream": 3, "Beige/Tan": 1 }, traits: { minimalist: 2, feminine: 1 }, aesthetic: "Clean Girl Energy" },
        { id: "red", label: "Deep red almond nails", image: img("photo-1519014816548-bf5fe059798b"), scores: { "Black": 3, "Brown": 1 }, traits: { bold: 2, edgy: 2 }, aesthetic: "Dark Feminine" },
        { id: "pink", label: "Blush chrome set", image: img("photo-1632345031435-8727f6897d53"), scores: { "Pink": 4 }, traits: { feminine: 3, bold: 1 }, aesthetic: "Coquette Energy" },
        { id: "latte", label: "Latte glazed neutral", image: img("photo-1607779097040-26e80aa78e66"), scores: { "Beige/Tan": 3, "Brown": 2 }, traits: { minimalist: 2, casual: 1 }, aesthetic: "Pinterest Neutral Core" }
      ]
    },
    {
      id: "shoes",
      tag: "Shoe Theory",
      title: "Your whole day has to be built around one shoe.",
      subtitle: "Which pair is worth the commitment?",
      options: [
        { id: "loafers", label: "Polished leather loafers", image: img("photo-1543163521-1bf539c55dd2"), scores: { "Brown": 3, "Black": 1 }, traits: { luxury: 2, minimalist: 1 }, aesthetic: "Old Money Chic" },
        { id: "sneakers", label: "Fresh white sneakers", image: img("photo-1542291026-7eec264c27ff"), scores: { "White/Cream": 3 }, traits: { casual: 2, minimalist: 2 }, aesthetic: "Clean Girl Energy" },
        { id: "heels", label: "Black strappy heels", image: img("photo-1543163521-1bf539c55dd2"), scores: { "Black": 4 }, traits: { edgy: 2, luxury: 1, bold: 1 }, aesthetic: "Dark Feminine" },
        { id: "ballet", label: "Ribbon ballet flats", image: img("photo-1515347619252-60a4bf4fff4f"), scores: { "Pink": 3, "Beige/Tan": 1 }, traits: { feminine: 3 }, aesthetic: "Coquette Energy" }
      ]
    },
    {
      id: "phone_case",
      tag: "Phone Case Era",
      title: "Your phone case should look like...",
      subtitle: "The mirror selfie accessory nobody admits matters.",
      options: [
        { id: "clear", label: "Clear case, clean layout", image: img("photo-1512499617640-c2f999098c01"), scores: { "White/Cream": 3 }, traits: { minimalist: 3, casual: 1 }, aesthetic: "Clean Girl Energy" },
        { id: "tortoise", label: "Tortoise shell gloss", image: img("photo-1511707171634-5f897ff02aa9"), scores: { "Brown": 3, "Beige/Tan": 1 }, traits: { luxury: 1, bold: 1 }, aesthetic: "Old Money Chic" },
        { id: "blackcase", label: "Matte black and sleek", image: img("photo-1516321318423-f06f85e504b3"), scores: { "Black": 4 }, traits: { edgy: 2, minimalist: 2 }, aesthetic: "Dark Feminine" },
        { id: "stickers", label: "Stickers, hearts, chaos", image: img("photo-1512428559087-560fa5ceab42"), scores: { "Pink": 3 }, traits: { bold: 3, feminine: 1 }, aesthetic: "Coquette Energy" }
      ]
    },
    {
      id: "pinterest_board",
      tag: "Pinterest Board",
      title: "Pick the board you would secretly name something dramatic.",
      subtitle: "Your saved pins know too much.",
      options: [
        { id: "neutrals", label: "Neutral capsule wardrobe", image: img("photo-1496747611176-843222e1e57c"), scores: { "Beige/Tan": 3, "White/Cream": 2 }, traits: { minimalist: 3, luxury: 1 }, aesthetic: "Pinterest Neutral Core" },
        { id: "noir", label: "Noir city romance", image: img("photo-1492684223066-81342ee5ff30"), scores: { "Black": 4 }, traits: { edgy: 3, bold: 1 }, aesthetic: "Dark Feminine" },
        { id: "balletcore", label: "Balletcore softness", image: img("photo-1518611012118-696072aa579a"), scores: { "Pink": 3, "White/Cream": 1 }, traits: { feminine: 3, minimalist: 1 }, aesthetic: "Coquette Energy" },
        { id: "heritage", label: "Heritage leather library", image: img("photo-1521587760476-6c12a4b040da"), scores: { "Brown": 4 }, traits: { luxury: 2, casual: 1 }, aesthetic: "Old Money Chic" }
      ]
    },
    {
      id: "random_snack",
      tag: "Very Scientific",
      title: "Pick a snack that matches your current emotional weather.",
      subtitle: "Yes, this counts. Trust the vibe engine.",
      options: [
        { id: "matcha", label: "Iced matcha and calm", image: img("photo-1515823064-d6e0c04616a7"), scores: { "White/Cream": 2, "Beige/Tan": 1 }, traits: { minimalist: 2, casual: 1 }, aesthetic: "Clean Girl Energy" },
        { id: "brownie", label: "Warm brownie situation", image: img("photo-1606313564200-e75d5e30476c"), scores: { "Brown": 3 }, traits: { casual: 2 }, aesthetic: "Pinterest Neutral Core" },
        { id: "berries", label: "Strawberries and cream", image: img("photo-1464965911861-746a04b4bca6"), scores: { "Pink": 3, "White/Cream": 1 }, traits: { feminine: 2 }, aesthetic: "Coquette Energy" },
        { id: "espresso", label: "Espresso, no explanation", image: img("photo-1514432324607-a09d9b4aefdd"), scores: { "Black": 2, "Brown": 2 }, traits: { edgy: 1, luxury: 1 }, aesthetic: "Dark Feminine" }
      ]
    },
    {
      id: "branch_lifestyle",
      tag: "Lifestyle",
      branch: { trait: "luxury", min: 5 },
      title: "A perfect afternoon has one main ingredient.",
      subtitle: "Your earlier choices unlocked this round.",
      alternate: {
        tag: "Weekend Mode",
        title: "Your weekend battery is at 12%. Pick the reset.",
        subtitle: "This round adapts to your earlier energy.",
        options: [
          { id: "walk", label: "Long walk, giant playlist", image: img("photo-1500530855697-b586d89ba3ee"), scores: { "Beige/Tan": 3, "White/Cream": 1 }, traits: { casual: 3, minimalist: 1 }, aesthetic: "Pinterest Neutral Core" },
          { id: "movie", label: "Movie night and gloss", image: img("photo-1485846234645-a62644f84728"), scores: { "Pink": 2, "Black": 1 }, traits: { casual: 2, feminine: 1 }, aesthetic: "Coquette Energy" },
          { id: "thrift", label: "Thrift finds and coffee", image: img("photo-1441986300917-64674bd600d8"), scores: { "Brown": 3, "Beige/Tan": 1 }, traits: { casual: 2, bold: 1 }, aesthetic: "Pinterest Neutral Core" },
          { id: "late_drive", label: "Late drive, city lights", image: img("photo-1492684223066-81342ee5ff30"), scores: { "Black": 3 }, traits: { edgy: 2, casual: 1 }, aesthetic: "Dark Feminine" }
        ]
      },
      options: [
        { id: "spa", label: "Spa robe and silence", image: img("photo-1540555700478-4be289fbecef"), scores: { "White/Cream": 3, "Beige/Tan": 2 }, traits: { luxury: 3, minimalist: 2 }, aesthetic: "Soft Luxury Minimalist" },
        { id: "vintage_shop", label: "Vintage shopping gems", image: img("photo-1441986300917-64674bd600d8"), scores: { "Brown": 3, "Black": 1 }, traits: { casual: 1, luxury: 1 }, aesthetic: "Old Money Chic" },
        { id: "rooftop", label: "Rooftop after dark", image: img("photo-1470337458703-46ad1756a187"), scores: { "Black": 4 }, traits: { edgy: 2, bold: 2 }, aesthetic: "Dark Feminine" },
        { id: "flower_market", label: "Flower market wandering", image: img("photo-1487530811176-3780de880c2d"), scores: { "Pink": 3, "Beige/Tan": 1 }, traits: { feminine: 3, casual: 1 }, aesthetic: "Coquette Energy" }
      ]
    },
    {
      id: "subtle_bag",
      tag: "Shopping Spree",
      title: "You won a free shopping spree. Pick one accessory first.",
      subtitle: "Pure impulse. The timer is fake, but the pressure is real.",
      highWeight: true,
      options: [
        { id: "black_bag", label: "Structured black shoulder bag", image: "assets/images/bags/1.png", scores: { "Black": 9 }, traits: { edgy: 2, luxury: 2, minimalist: 1 }, aesthetic: "Dark Feminine" },
        { id: "tan_bag", label: "Buttery tan everyday carry", image: "assets/images/bags/2.png", scores: { "Beige/Tan": 9, "Brown": 1 }, traits: { casual: 2, luxury: 1 }, aesthetic: "Pinterest Neutral Core" },
        { id: "cream_bag", label: "Cream mini top handle", image: "assets/images/bags/3.png", scores: { "White/Cream": 9 }, traits: { minimalist: 2, feminine: 1, luxury: 2 }, aesthetic: "Soft Luxury Minimalist" },
        { id: "pink_bag", label: "Blush satin tiny moment", image: "assets/images/bags/4.png", scores: { "Pink": 9 }, traits: { feminine: 3, bold: 1 }, aesthetic: "Coquette Energy" }
      ]
    },
    {
      id: "final_energy",
      tag: "Final Vibe",
      title: "Last one. What compliment would secretly make your week?",
      subtitle: "The algorithm is pretending not to care. It cares.",
      options: [
        { id: "expensive", label: "You look expensive", image: img("photo-1529139574466-a303027c1d8b"), scores: { "Black": 2, "White/Cream": 2, "Beige/Tan": 1 }, traits: { luxury: 3, minimalist: 1 }, aesthetic: "Soft Luxury Minimalist" },
        { id: "effortless", label: "You make basics look cool", image: img("photo-1496747611176-843222e1e57c"), scores: { "Beige/Tan": 3, "White/Cream": 1 }, traits: { minimalist: 2, casual: 2 }, aesthetic: "Clean Girl Energy" },
        { id: "mysterious", label: "Your energy is intimidating", image: img("photo-1485871981521-5b1fd3805eee"), scores: { "Black": 4 }, traits: { edgy: 3, bold: 1 }, aesthetic: "Dark Feminine" },
        { id: "pretty", label: "You look like a Pinterest board", image: img("photo-1518611012118-696072aa579a"), scores: { "Pink": 3, "Brown": 1 }, traits: { feminine: 3, bold: 1 }, aesthetic: "Coquette Energy" }
      ]
    }
  ];
})();
