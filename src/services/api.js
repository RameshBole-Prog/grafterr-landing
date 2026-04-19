import content from "../data/content.json";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const fetchHeroContent = async () => {
  await delay(1200);
  return content.hero;
};

export const fetchFeaturesContent = async () => {
  await delay(1200);
  return content.featuresSection;
};