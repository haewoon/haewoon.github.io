import papers from "./research.json";
import { themes } from "./themes";

// Editorial coding of CV entries. Use a second theme for a substantive
// question or result, not a shared platform, geographic setting or method.
// Sources: SoDA Lab overrides.yml (including alternate titles for C91, J19,
// C65, C30, C90, C80). Additional records: SMU 5326 and 6288, arXiv 2508.03247
// and 2612.04986, Nature d41586-026-03822-5 (Correspondence), and the C97 accepted manuscript.
const [attention, order, culture, representation, ai] = [0,1,2,3,4];
const readings: Record<string, [number[],string]> = {
  C14: [[order], "When someone unfollows you on Twitter, how likely are you to unfollow them in return?"],
  C13: [[order], "Does receiving a reply help sustain a one-sided Twitter relationship?"],
  C11: [[order], "What kinds of posting behavior lead people to end a connection on Twitter?"],
  C96: [[culture], "Which combinations of country of origin and genre travel especially well across national streaming markets?"],
  C69: [[culture], "When news outlets rewrite headlines for Twitter, which changes draw more engagement?"],
  C46: [[representation], "Which differences between readers disappear when we group news stories into broad categories?"],
  C39: [[representation], "Whose interests are most visible when a small set of demographic groups dominates news sharing?"],
  C45: [[culture], "Which stories draw attention across borders and which remain distinctive to local news cultures?"],
  C24: [[culture], "How does the emotional tone of a headline relate to a story’s popularity and the comments it attracts?"],

  C91: [[ai], "Can AI recognize that the same post may break one community’s rules and fit another’s?"],
  C72: [[culture], "How do the triggers of toxic exchanges on Reddit vary across cultural settings?"],
  J16: [[culture], "Which words precede toxic exchanges across Reddit, and which matter only in particular communities?"],
  C70: [[attention], "How do news sharing and polarized networks relate to later anti-Asian hate speech?"],
  C19: [[culture], "How does a player’s language change as a conversation turns toxic?"],
  C77: [[culture], "How does political partisanship shape which false claims Twitter users challenge?"],
  C71: [[representation], "Whose voices are underrepresented in a national collection of everyday conversations?"],
  J17: [[attention,culture], "How do the balance of opposing networks and the positions people express relate to political action on gun policy?"],
  C74: [[attention], "How do ideas move from the people who first propose them to those who spread them?"],
  C65: [[attention], "When do academic credentials attract votes and replies under different community rules?"],
  C58: [[attention,culture], "How do interaction and language differ between politically like-minded groups and spaces where opposing views meet?"],
  C54: [[culture], "How do political ideology and hate speech figure in a community built around free expression?"],
  C31: [[attention], "As players advance in a multiplayer game, when do friendships predict whether they stay?"],

  C66: [[attention], "What does the audience of a news outlet tell us about its politics beyond the words it publishes?"],
  C30: [[representation], "How do news images portray gender and political candidates alongside the language of a story?"],
  J18: [[representation], "Which occupations have views on generative AI that differ from the overall picture on Twitter?"],
  C75: [[representation], "When a new prime minister takes office, how much does the mix of people expressing opinions change?"],
  J14: [[representation], "How do fighting games exaggerate character traits across gender, national origin and skin color?"],
  J13: [[representation], "How can public health campaigns tailor persuasive messages to different audience segments?"],
  J5: [[representation], "How do local conventions shape the way people portray themselves through avatars?"],
  C38: [[representation], "How do people in Qatar adapt social platforms to express identities the designers may have overlooked?"],
  C26: [[attention], "How does the cultural mix of a person’s Twitter network relate to the solidarity they express after an attack?"],

  C97: [[attention], "When a subscription brings new players to a game, what does its achievement rate tell us about the people playing it?"],
  J8: [[attention], "Can personas built from viewing behavior predict the content different audiences prefer?"],
  J4: [[culture], "How can thousands of audience segments become a handful of culturally grounded personas?"],
  C42: [[attention], "Which videos reach enough viewers while still distinguishing one audience from another?"],
  C40: [[culture], "How can interviews with Middle Eastern users help researchers interpret YouTube activity when building audience personas?"],
  C28: [[attention], "How does the content a channel publishes shape the audience its personas represent?"],
  C89: [[culture,ai], "How do language and cultural cues affect the depression symptoms a model attributes to different people?"],
  C94: [[ai], "Do language models judge the same depression symptoms differently when the writer’s apparent gender changes?"],
  C85: [[culture,ai], "When language models simulate public opinion in China and the United States, whose views do they miss?"],

  C95: [[culture], "How did the language of Korean Go commentary change as AI evaluations became routine?"],
  C86: [[representation], "When do people and AI disagree about whose identity a synthetic face conveys?"],
  C92: [[representation], "Which groups’ everyday choices do language models struggle to reproduce under time constraints?"],
  C90: [[culture], "When does persuasion change a language model’s stated beliefs?"],
  C93: [[culture], "How consistently does a language model apply the same moral framework across reasoning steps?"],
  J22: [[order], "When can a leader help a team of AI agents recover from an initially mistaken majority?"],
  C81: [[order,culture], "How well can ChatGPT explain why a post conveys hate when the message is implicit?"],
  C80: [[order,culture], "Can language models explain how seemingly innocuous words target a group with hate?"],
};

export const membership = papers.map(p => {
  const [secondary, question] = readings[p.id] ?? [[], ""];
  const tags = [p.theme, ...secondary];
  if (new Set(tags).size !== tags.length || tags.some(t => !themes[t])) throw Error(p.id);
  return {...p, tags, question};
});
export const pairs = themes.flatMap((_,a) => themes.flatMap((_,b) => {
  if (a>=b) return [];
  const common = membership.filter(p=>p.tags.includes(a) && p.tags.includes(b));
  return [{a,b,common}];
}));
