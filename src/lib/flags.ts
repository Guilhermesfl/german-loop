export type FeatureFlags = {
  paraphraseEnabled: boolean;
  adsEnabled: boolean;
  provider: "openai" | "cloudflare" | "none";
  paraphraseBudgetPerSession: number;
};

export const flags: FeatureFlags = {
  paraphraseEnabled: false,
  adsEnabled: true,
  provider: "openai",
  paraphraseBudgetPerSession: 0, // cents-equivalent budget; 0 means skip
};
