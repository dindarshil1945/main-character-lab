(function () {
  const RESULTS = {
    "Soft Luxury Minimalist": {
      description: "Your vibe is polished, airy, and quietly expensive. You prefer pieces that whisper quality instead of begging for attention.",
      traits: ["soft neutrals", "intentional details", "low-drama luxury"]
    },
    "Clean Girl Energy": {
      description: "You are fresh, composed, and camera-ready without looking like you tried too hard. Your taste leans crisp, light, and effortless.",
      traits: ["glowy basics", "fresh silhouettes", "calm confidence"]
    },
    "Dark Feminine": {
      description: "Your aesthetic has mystery, structure, and a little cinematic tension. You choose sharp contrast and make it feel personal.",
      traits: ["sleek contrast", "night-out polish", "magnetic edge"]
    },
    "Pinterest Neutral Core": {
      description: "You collect warm, wearable beauty: cafe tones, layered textures, and outfits that make everyday life look curated.",
      traits: ["warm neutrals", "easy styling", "saved-board energy"]
    },
    "Coquette Energy": {
      description: "Your style language is playful, feminine, and charming with a wink. You know tiny details can carry the entire look.",
      traits: ["soft color", "sweet details", "romantic timing"]
    },
    "Old Money Chic": {
      description: "You gravitate toward heritage polish, classic shapes, and a wardrobe that looks like it has stories and standards.",
      traits: ["classic codes", "warm leather", "timeless polish"]
    }
  };

  const COLOR_NAMES = ["Black", "Beige/Tan", "White/Cream", "Pink", "Brown"];
  const TRAIT_NAMES = ["minimalist", "bold", "luxury", "casual", "feminine", "edgy"];

  function emptyScoreMap(keys) {
    return keys.reduce((map, key) => {
      map[key] = 0;
      return map;
    }, {});
  }

  function calculateResult(answers) {
    const colorScores = emptyScoreMap(COLOR_NAMES);
    const traitScores = emptyScoreMap(TRAIT_NAMES);
    const aestheticScores = {};

    answers.forEach((answer) => {
      Object.entries(answer.scores || {}).forEach(([color, value]) => {
        colorScores[color] = (colorScores[color] || 0) + value;
      });
      Object.entries(answer.traits || {}).forEach(([trait, value]) => {
        traitScores[trait] = (traitScores[trait] || 0) + value;
      });
      aestheticScores[answer.aesthetic] = (aestheticScores[answer.aesthetic] || 0) + 1;
    });

    const sortedColors = Object.entries(colorScores).sort((a, b) => b[1] - a[1]);
    const totalColorPoints = sortedColors.reduce((sum, [, value]) => sum + value, 0) || 1;
    const predictedColor = sortedColors[0][0];
    const confidence = Math.round((sortedColors[0][1] / totalColorPoints) * 100);

    let personalityResult = Object.entries(aestheticScores).sort((a, b) => b[1] - a[1])[0]?.[0] || "Clean Girl Energy";
    if (traitScores.luxury >= 9 && traitScores.minimalist >= 7) personalityResult = "Soft Luxury Minimalist";
    if (traitScores.edgy >= 8 && colorScores.Black >= sortedColors[0][1] - 2) personalityResult = "Dark Feminine";
    if (traitScores.feminine >= 9 && colorScores.Pink >= sortedColors[0][1] - 2) personalityResult = "Coquette Energy";
    if (colorScores.Brown >= sortedColors[0][1] - 1 && traitScores.luxury >= 6) personalityResult = "Old Money Chic";
    if ((colorScores["Beige/Tan"] + colorScores["White/Cream"]) >= colorScores.Black + 5 && traitScores.casual >= 5) {
      personalityResult = "Pinterest Neutral Core";
    }

    return {
      colorScores,
      traitScores,
      aestheticScores,
      predictedColor,
      confidence: Math.max(51, Math.min(96, confidence + 22)),
      personalityResult,
      resultCopy: RESULTS[personalityResult]
    };
  }

  window.SCORING = { calculateResult, RESULTS, COLOR_NAMES, TRAIT_NAMES };
})();
