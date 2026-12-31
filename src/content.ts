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
  lightName: string,
  description: string,
  why: string,
  alternative: string,
  ref = 0,
) {
  return {
    demo,
    name,
    lightName,
    description,
    why,
    alternative,
    link: links[ref],
  };
}
export const patterns = {
  unsubscribe: pattern(
    "unsubscribe",
    "Buried exit",
    "Visible unsubscribe",
    "The exit sits among unrelated footer links.",
    "You have to recognize a vague label before you can leave.",
    "A clearly named unsubscribe action stops the messages directly.",
  ),
  download: pattern(
    "download",
    "Misdirection",
    "Named destination",
    "The biggest download button points to a bundle.",
    "A familiar verb can draw attention away from the file name.",
    "The button states the file type and name, so you can check the destination before choosing.",
  ),
  trial: pattern(
    "trial",
    "Quiet renewal",
    "Upfront renewal",
    "The large zero describes only the introductory period.",
    "A recurring fee in smaller type is easier to overlook.",
    "The amount, renewal date and cancellation terms appear together before you decide.",
  ),
  prompts: pattern(
    "prompts",
    "Repeated requests",
    "Respecting refusal",
    "A refusal triggers another pitch.",
    "Saying yes becomes the shortest way to dismiss the prompts.",
    "Declining ends the conversation. You can come back if you change your mind.",
  ),
  password: pattern(
    "password",
    "Changing rules",
    "Live requirements",
    "One hint asks for a symbol. Another rejects symbols.",
    "Contradictory instructions turn a simple task into guesswork.",
    "The list updates as you build a fictional example. These are practice rules for the exercise.",
    2,
  ),

  hero: pattern(
    "intro",
    "Visual hierarchy",
    "Equal emphasis",
    "One bright button gets most of the space. The other asks you to accept a loss.",
    "The easiest action to see can feel like the expected answer.",
    "Both answers get the same space and color. You can choose whether to receive alerts without endorsing a judgment about yourself.",
  ),
  cookies: pattern(
    "cookies",
    "Unequal effort",
    "Equal effort",
    "Accepting takes one tap. Declining means finding and changing individual switches.",
    "Extra steps make a privacy choice more work.",
    "Accepting and rejecting take one tap each. Optional uses start off, so you can leave them off without opening preferences.",
  ),
  choice: pattern(
    "choice",
    "Biased choice",
    "Explicit choice",
    "Personalization starts selected. Declining sounds like a downgrade.",
    "Doing nothing can look like agreement.",
    "Each answer names what happens to your reading history. Neither is selected until you choose.",
  ),
  pricing: pattern(
    "pricing",
    "Drip pricing",
    "Upfront pricing",
    "Fees arrive after the $79 headline. Protection and priority start checked.",
    "That first figure can anchor expectations, even as the price rises.",
    "The $95 minimum includes both fees. Seeing the full cost up front makes it easier to compare offers.",
  ),
  addon: pattern(
    "pricing",
    "Preselection",
    "Optional protection",
    "Leaving protection checked costs $9.",
    "A skipped checkbox can become a purchase.",
    "Protection starts off. Choosing it adds $9 to the total immediately, so you can weigh the cost before confirming.",
  ),
  urgency: pattern(
    "urgency",
    "False scarcity",
    "Clear availability",
    "A looping clock and invented readers suggest a race for two places.",
    "A deadline can cut short the time spent comparing options.",
    "The count shows what’s available. The price and booking terms tell you whether waiting matters.",
  ),
  prefs: pattern(
    "prefs",
    "Confusing defaults",
    "Separate permissions",
    "Some switches grant access while another withdraws it.",
    "The update switch reverses the meaning of “on”.",
    "Each switch grants one permission. Turning it off always withdraws that permission.",
  ),
  words: pattern(
    "words",
    "Confirmshaming",
    "Plain language",
    "The refusal puts a judgment in your mouth.",
    "You have to agree with the judgment to say no.",
    "The words describe the action you’re taking. You can answer without agreeing to a judgment about yourself.",
    1,
  ),
  cancel: pattern(
    "cancel",
    "Obstruction",
    "Visible cancellation",
    "The way out runs through settings and a retention pitch.",
    "Every interruption gives you another reason to give up.",
    "Cancellation is visible beside the plan. One confirmation explains when access ends before you commit.",
  ),
  form: pattern(
    "form",
    "Vanishing instructions",
    "Persistent labels",
    "Hints disappear when typing starts. Errors arrive together at the end.",
    "Remembering a format while correcting an error adds work.",
    "Labels stay visible while you type. If a field needs attention, the instructions appear next to it.",
    2,
  ),
  access: pattern(
    "access",
    "Low contrast",
    "Readable text",
    "Pale text blends into the white sample.",
    "Low contrast can hide information, particularly in glare.",
    "The slider starts above the 4.5 to 1 threshold for ordinary text. Move it to see how brightness changes legibility.",
    3,
  ),
  target: pattern(
    "access",
    "Small targets",
    "Room to tap",
    "A tiny symbol leaves little room for error.",
    "Closely spaced controls can make precise taps harder.",
    "The button names the action and gives your finger room to land.",
    4,
  ),
  news: pattern(
    "news",
    "Bundled consent",
    "Separate opt-in",
    "Extra messages come with the newsletter unless you intervene.",
    "Interest in one topic can be mistaken for broad permission.",
    "Monthly essays and weekly invitations are separate choices. You know how often to expect each message.",
  ),
};
export const phrases = [
  [
    "No thanks, I hate saving money.",
    "No thanks.",
    "Refusing an offer says nothing about how you feel about saving money.",
    "A short refusal leaves your reasons private.",
  ],
  [
    "Continue without protecting yourself.",
    "Continue without extra protection.",
    "The wording makes skipping an optional purchase sound dangerous.",
    "The wording identifies the exact extra you’re skipping.",
  ],
  [
    "Yes, make me smarter.",
    "Subscribe to the newsletter.",
    "The promise of feeling smarter leaves out what you’re signing up for.",
    "“Subscribe” tells you exactly what the button does.",
  ],
  [
    "I understand that I’ll miss out.",
    "Decline offer.",
    "A refusal shouldn’t require a declaration of regret.",
    "You can decline the offer without explaining how you feel about it.",
  ],
];

export const topics = {
  hero: "Notification choices",
  cookies: "Cookie consent",
  choice: "Recommendations",
  download: "Download buttons",
  pricing: "Hidden costs",
  urgency: "Urgency & scarcity",
  trial: "Free trials",
  prefs: "Privacy defaults",
  words: "Persuasive language",
  prompts: "Repeated prompts",
  cancel: "Cancellation",
  form: "Form errors",
  password: "Password rules",
  access: "Accessibility",
  news: "Newsletters",
  unsubscribe: "Unsubscribe",
};
export type Topic = keyof typeof topics;
export const comparisons: Record<Topic, string> = {
  hero: "DARK makes refusal sound like a loss. LIGHT makes either answer equally easy to choose.",
  cookies:
    "DARK puts refusal behind preferences. LIGHT gives it the same one-tap route as acceptance.",
  choice:
    "DARK starts with a suggestion already selected. LIGHT waits for an explicit answer.",
  download:
    "DARK uses the largest button for an unrelated bundle. LIGHT names the file you came for.",
  pricing:
    "DARK anchors you at $79 and adds $16 in required fees later. LIGHT starts at $95, with extras off.",
  urgency:
    "The same 48 seats are available in both versions. Only DARK invents a deadline and a crowd.",
  trial:
    "The terms are identical. DARK draws your eye to $0. LIGHT puts the renewal amount beside the decision.",
  prefs:
    "DARK combines permissions and reverses one switch. LIGHT keeps each permission separate and off by default.",
  words:
    "DARK asks you to endorse a feeling. LIGHT names the action without judging your decision.",
  prompts:
    "DARK treats a refusal as another opportunity to ask. LIGHT stops after the first answer.",
  cancel:
    "DARK adds account menus and a retention offer. LIGHT takes you straight to confirmation.",
  form: "DARK asks for five fields and a second confirmation. LIGHT uses two labeled fields with specific fixes.",
  password:
    "DARK gives conflicting hints after submission. LIGHT shows the actual rules while you build.",
  access:
    "DARK relies on a small icon and a colored dot. LIGHT adds a label, a larger target and a written status.",
  news: "DARK bundles invitations with essays. LIGHT leaves the second subscription up to you.",
  unsubscribe:
    "DARK hides the exit under email preferences. LIGHT lets you leave from the message itself.",
};
