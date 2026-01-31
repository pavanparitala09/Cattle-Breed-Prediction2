export const simulatePrediction = (file) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: {
          breed: "Holstein Friesian",
          confidence: 96.5,
          image: URL.createObjectURL(file), // Echo back the image for display
          basicInfo: {
            milkYield: "High (25-30 liters/day)",
            avgHeight: "145-165 cm",
            avgWeight: "580-600 kg",
            advantages: ["High milk production", "Adaptable to various climates", "Good temperament"],
            disadvantages: ["Requires high quality feed", "Susceptible to heat stress"]
          },
          advancedInfo: {
            lifespan: "10-15 years",
            diet: "Requires significant roughage, grains, and protein supplements. High water intake.",
            origin: "North Holland and Friesland (Netherlands)",
            culturalSignificance: "Most common dairy breed globally. Often featured in dairy advertisements and festivals celebrating dairy farming.",
            festivals: "Featured in various agricultural shows and dairy expos worldwide."
          }
        }
      });
    }, 2500); // Simulate network delay for effect
  });
};
