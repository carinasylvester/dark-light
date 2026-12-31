export const links = [
  [
    "FTC · How dark patterns trick or trap consumers",
    "https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers",
  ],
  [
    "Deceptive Patterns · Confirmshaming",
    "https://www.deceptive.design/types/confirmshaming",
  ],
  ["W3C · Accessible forms", "https://www.w3.org/WAI/tutorials/forms/"],
  [
    "W3C · Minimum contrast",
    "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
  ],
  [
    "W3C · Target size",
    "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
  ],
];
function pattern(
  demo: string,
  name: string,
  description: string,
  why: string,
  alternative: string,
  ref = 0,
) {
  return { demo, name, description, why, alternative, link: links[ref] };
}
export const patterns = {
  hero: pattern(
    "intro",
    "Visual hierarchy",
    "One bright button gets most of the space. The other asks you to accept a loss.",
    "The easiest action to see can feel like the expected answer.",
    "Give both answers equal weight and name the outcome.",
  ),
  cookies: pattern(
    "cookies",
    "Unequal effort",
    "Accepting takes one tap. Declining means finding and changing individual switches.",
    "Extra steps make a privacy choice more work.",
    "Put rejection beside acceptance, with optional uses off by default.",
  ),
  choice: pattern(
    "choice",
    "Biased choice",
    "Personalization starts selected. Declining sounds like a downgrade.",
    "Doing nothing can look like agreement.",
    "Ask for a choice and describe how reading history would be used.",
  ),
  pricing: pattern(
    "pricing",
    "Drip pricing",
    "Fees arrive after the $79 headline. Protection and priority start checked.",
    "That first figure can anchor expectations, even as the price rises.",
    "Show the $95 required cost immediately and let people add extras themselves.",
  ),
  addon: pattern(
    "pricing",
    "Preselection",
    "Leaving protection checked costs $9.",
    "A skipped checkbox can become a purchase.",
    "Start without protection and show the new total when it is added.",
  ),
  urgency: pattern(
    "urgency",
    "False scarcity",
    "A looping clock and invented readers suggest a race for two places.",
    "A deadline can cut short the time spent comparing options.",
    "Report actual availability. Use a deadline only when it changes the terms.",
  ),
  prefs: pattern(
    "prefs",
    "Confusing defaults",
    "Some switches grant access while another withdraws it.",
    "A double negative makes it easy to reverse your intention.",
    "Use a consistent direction and separate permissions.",
  ),
  words: pattern(
    "words",
    "Confirmshaming",
    "The refusal puts a judgment in your mouth.",
    "You have to agree with the judgment to say no.",
    "Describe the action without attaching a personality trait.",
    1,
  ),
  cancel: pattern(
    "cancel",
    "Obstruction",
    "The way out runs through settings and a retention pitch.",
    "Every interruption gives you another reason to give up.",
    "Keep cancellation visible and confirm the consequence once.",
  ),
  form: pattern(
    "form",
    "Vanishing instructions",
    "Hints disappear when typing starts. Errors arrive together at the end.",
    "Remembering a format while correcting an error adds work.",
    "Keep labels visible and suggest a fix next to each field.",
    2,
  ),
  access: pattern(
    "access",
    "Low contrast",
    "Pale text blends into the white sample.",
    "Low contrast can hide information, particularly in glare.",
    "Use at least 4.5 to 1 for ordinary body text under WCAG AA.",
    3,
  ),
  target: pattern(
    "access",
    "Small targets",
    "A tiny symbol leaves little room for error.",
    "Closely spaced controls can make precise taps harder.",
    "Give controls generous hit areas and visible labels.",
    4,
  ),
  news: pattern(
    "news",
    "Bundled consent",
    "Extra messages come with the newsletter unless you intervene.",
    "Interest in one topic can be mistaken for broad permission.",
    "Ask separately and explain how often each message arrives.",
  ),
};
export const phrases = [
  [
    "No thanks, I hate saving money.",
    "No thanks.",
    "Refusing an offer says nothing about how you feel about saving money.",
  ],
  [
    "Continue without protecting yourself.",
    "Continue without extra protection.",
    "The first version implies personal danger. The second names the optional add-on.",
  ],
  [
    "Yes, make me smarter.",
    "Subscribe to the newsletter.",
    "A compliment hides what happens next. A concrete verb makes the commitment clear.",
  ],
  [
    "I understand that I’ll miss out.",
    "Decline offer.",
    "A refusal shouldn’t require a declaration of regret.",
  ],
];
