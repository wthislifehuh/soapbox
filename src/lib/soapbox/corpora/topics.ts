/**
 * Random Topics — English. Written for this site; nothing here is copied from
 * any other prompt list.
 *
 * Difficulty is about what the answer needs, not how clever the topic sounds:
 * easy is an opinion on something familiar, medium needs a reason and an
 * example, hard is abstract, two-sided, or a position you probably don't hold.
 *
 * "Roast" prompts roast things, habits and trends — never people or groups.
 */

import type { Prompt } from "../types";
import { prompts } from "./define";

const general = prompts("en", "random", "general", {
  1: ["easy", "What is the most useful thing you learned outside school?"],
  2: ["easy", "Is it better to be a morning person or a night person?"],
  3: [
    "medium",
    "Should everyone learn to cook five dishes well before they turn twenty-five?",
  ],
  4: ["medium", "What makes a place feel like home?"],
  5: ["medium", "Is it rude to wear earphones in a shared office?"],
  6: ["hard", "Is being busy a sign of success or a sign of poor planning?"],
  7: ["easy", "What is one small habit that made your life noticeably better?"],
  8: [
    "hard",
    "Should people be judged by their intentions or by their results?",
  ],
  9: [
    "medium",
    "Is it worth learning a skill you will probably never be paid for?",
  ],
  10: ["hard", "Does convenience make us happier, or just faster?"],
  11: ["easy", "What is the best thing about the place you live?"],
  12: [
    "medium",
    "Is it better to have a few close friends or many casual ones?",
  ],
  13: ["easy", "What is a chore you secretly enjoy?"],
  14: ["hard", "Is it ever right to break a rule you think is unfair?"],
  15: [
    "medium",
    "Should everyone spend a year in a job that serves customers face to face?",
  ],
});

const hot = prompts("en", "random", "hot", {
  1: ["easy", "Meetings should have a hard limit of 25 minutes."],
  2: ["medium", "Most online reviews are useless."],
  3: ["medium", "Working from home is better for everyone except managers."],
  4: ["easy", "Voice notes longer than one minute should be banned."],
  5: ["hard", "Personal branding has made the internet worse."],
  6: ["medium", "Tipping culture should not spread to Malaysia."],
  7: ["hard", "Productivity apps make people less productive."],
  8: ["easy", "Sequels are almost always worse than the original."],
  9: [
    "medium",
    "A four-day work week would not reduce the work, only the days.",
  ],
  10: [
    "hard",
    "Being good at your job matters less than being good at explaining your job.",
  ],
  11: ["easy", "The office printer is the least reliable machine ever built."],
  12: ["medium", "Most work emails could be a single sentence."],
  13: ["medium", "Open-book exams are a fairer test than closed-book ones."],
  14: ["hard", "Having more choice makes people less happy, not more."],
  15: ["easy", "Terms and conditions should fit on a single page."],
});

const worst = prompts("en", "random", "worst", {
  1: ["easy", "Defend this: pineapple belongs on every pizza."],
  2: [
    "medium",
    "Defend this: reply-all should be the default for every email.",
  ],
  3: ["medium", "Defend this: nobody should ever take annual leave."],
  4: [
    "hard",
    "Defend this: meetings without an agenda are the most creative meetings.",
  ],
  5: ["easy", "Defend this: socks with sandals is the peak of fashion."],
  6: [
    "medium",
    "Defend this: every office should replace chairs with standing desks.",
  ],
  7: [
    "hard",
    "Defend this: the customer is always right, even when they are wrong.",
  ],
  8: [
    "easy",
    "Defend this: cold coffee is better than hot coffee in every situation.",
  ],
  9: [
    "hard",
    "Defend this: companies should promote people who complain the most.",
  ],
  10: [
    "medium",
    "Defend this: presentations work better with more text on every slide.",
  ],
  11: [
    "easy",
    "Defend this: the snooze button is the greatest invention of the century.",
  ],
  12: [
    "medium",
    "Defend this: every work email should end with at least three emojis.",
  ],
  13: [
    "medium",
    "Defend this: the last person to join a queue should be served first.",
  ],
  14: [
    "hard",
    "Defend this: the loudest person in the meeting should make every decision.",
  ],
  15: ["hard", "Defend this: every team should get a new manager every month."],
});

const eli5 = prompts("en", "random", "eli5", {
  1: [
    "easy",
    "Explain to a five-year-old how the internet gets into your phone.",
  ],
  2: ["medium", "Explain to a five-year-old why prices go up over time."],
  3: ["medium", "Explain to a five-year-old what a bank does with your money."],
  4: [
    "hard",
    "Explain to a five-year-old what artificial intelligence is, and what it is not.",
  ],
  5: ["easy", "Explain to a five-year-old why we have time zones."],
  6: ["medium", "Explain to a five-year-old what a company is."],
  7: [
    "hard",
    "Explain to a five-year-old how an election decides who is in charge.",
  ],
  8: [
    "easy",
    "Explain to a five-year-old why the sky changes colour at sunset.",
  ],
  9: [
    "hard",
    "Explain to a five-year-old what a password is protecting you from.",
  ],
  10: [
    "medium",
    "Explain to a five-year-old how a parcel gets from a shop to your door.",
  ],
  11: ["easy", "Explain to a five-year-old why we need to sleep."],
  12: ["medium", "Explain to a five-year-old how a plane stays in the air."],
  13: ["medium", "Explain to a five-year-old what insurance is for."],
  14: [
    "hard",
    "Explain to a five-year-old what “the cloud” is, and where your photos really live.",
  ],
  15: ["easy", "Explain to a five-year-old why we sort rubbish for recycling."],
});

const roast = prompts("en", "random", "roast", {
  1: ["easy", "Roast the open-plan office."],
  2: ["easy", "Roast the family group chat."],
  3: ["medium", "Roast the “quick call” that lasts an hour."],
  4: ["medium", "Roast subscription services."],
  5: ["hard", "Roast motivational quotes on social media."],
  6: ["easy", "Roast self-checkout machines."],
  7: ["medium", "Roast the phrase “let's touch base”."],
  8: ["hard", "Roast the idea of “hustle culture”."],
  9: ["medium", "Roast airport food prices."],
  10: ["hard", "Roast the annual performance review."],
  11: ["easy", "Roast the out-of-office auto-reply."],
  12: ["medium", "Roast the humblebrag post."],
  13: [
    "medium",
    "Roast the “unlimited” data plan that slows down after a week.",
  ],
  14: ["easy", "Roast the printer that only jams when you are running late."],
  15: ["hard", "Roast the idea that everyone needs a side hustle."],
});

const pitch = prompts("en", "random", "pitch", {
  1: ["easy", "Pitch an app that finds the shortest queue anywhere."],
  2: ["medium", "Pitch a product that ends forgotten umbrellas forever."],
  3: ["medium", "Pitch a café where the menu changes based on the weather."],
  4: [
    "hard",
    "Pitch a service that makes office meetings shorter, and say how you would charge for it.",
  ],
  5: ["easy", "Pitch a gadget that stops you from losing your keys."],
  6: [
    "hard",
    "Pitch a subscription people would be glad to pay for every month.",
  ],
  7: [
    "medium",
    "Pitch a feature that would make public transport more pleasant.",
  ],
  8: ["easy", "Pitch a new flavour of ice cream and why it will sell."],
  9: [
    "hard",
    "Pitch a business that helps small shops compete with online giants.",
  ],
  10: [
    "medium",
    "Pitch a tool that helps friends split bills without awkwardness.",
  ],
  11: [
    "easy",
    "Pitch a board game for a family that never agrees on anything.",
  ],
  12: ["medium", "Pitch a way to keep the office pantry clean for good."],
  13: [
    "medium",
    "Pitch an app that tells you which mamak nearby still has roti canai at 3 a.m.",
  ],
  14: [
    "hard",
    "Pitch a business that turns unsold hawker food into cheap meals, and say how it makes money.",
  ],
  15: ["easy", "Pitch a better name for Monday."],
});

const money = prompts("en", "random", "money", {
  1: ["easy", "Is it better to save for a holiday or for an emergency first?"],
  2: ["medium", "Should you ever lend money to a friend?"],
  3: [
    "medium",
    "Is buying a house still a good goal for people in their twenties?",
  ],
  4: ["hard", "Should schools teach personal finance before algebra?"],
  5: ["easy", "What is one purchase that was worth every cent?"],
  6: ["medium", "Buy now, pay later: helpful tool or trap?"],
  7: ["hard", "Is a high salary worth a job you dislike?"],
  8: ["easy", "Cash or card: which one should win?"],
  9: ["hard", "Should couples keep their money separate or combined?"],
  10: [
    "medium",
    "Is it smarter to rent your whole life and invest the difference?",
  ],
  11: ["easy", "Is it worth paying extra for faster delivery?"],
  12: ["medium", "Should you tell your friends how much you earn?"],
  13: [
    "medium",
    "Is a cheap phone that lasts two years better value than a pricey one that lasts five?",
  ],
  14: [
    "hard",
    "Does more money stop making people happier after a certain point?",
  ],
  15: ["easy", "What is the most overpriced thing people keep buying anyway?"],
});

const tech = prompts("en", "random", "tech", {
  1: ["easy", "Which app would you delete forever if you had to pick one?"],
  2: ["medium", "Should children have smartphones before they turn twelve?"],
  3: ["medium", "Is AI going to make work more interesting or more boring?"],
  4: [
    "hard",
    "Is facial recognition in public places a net positive or a net negative?",
  ],
  5: ["easy", "Would you ride in a car with no driver?"],
  6: ["medium", "Should companies be allowed to read employees' work chats?"],
  7: [
    "hard",
    "Who should be responsible when an algorithm makes a harmful decision?",
  ],
  8: ["easy", "Is a smartwatch useful or just a second phone?"],
  9: [
    "hard",
    "Should software engineers need a licence, like doctors and lawyers?",
  ],
  10: [
    "medium",
    "Do we still need to learn things we can look up in five seconds?",
  ],
  11: ["easy", "Paper books or e-readers: which one wins?"],
  12: ["medium", "Should schools teach children how to spot fake news online?"],
  13: ["medium", "Is it rude to check your phone during a meal with friends?"],
  14: [
    "hard",
    "Should people have the right to be forgotten by search engines?",
  ],
  15: ["easy", "Which app got worse after an update, and what went wrong?"],
});

const wyr = prompts("en", "random", "wyr", {
  1: [
    "easy",
    "Would you rather never use a lift again or never use stairs again?",
  ],
  2: ["easy", "Would you rather work four long days or six short days?"],
  3: [
    "medium",
    "Would you rather be the best in a small team or average in a famous one?",
  ],
  4: [
    "medium",
    "Would you rather have a great boss and a boring job, or a bad boss and an exciting job?",
  ],
  5: ["hard", "Would you rather know how you will die or when you will die?"],
  6: ["easy", "Would you rather give up coffee or give up dessert?"],
  7: [
    "medium",
    "Would you rather speak every language or play every instrument?",
  ],
  8: [
    "hard",
    "Would you rather be very rich and unknown, or famous with an ordinary income?",
  ],
  9: [
    "medium",
    "Would you rather present to a thousand strangers or to ten people you know?",
  ],
  10: [
    "hard",
    "Would you rather relive your best year or skip your worst one?",
  ],
  11: ["easy", "Would you rather live by the beach or in the hills?"],
  12: [
    "easy",
    "Would you rather have free flights for life or free food for life?",
  ],
  13: [
    "medium",
    "Would you rather always be ten minutes early or always ten minutes late?",
  ],
  14: [
    "medium",
    "Would you rather build your own idea alone or someone else's idea in a great team?",
  ],
  15: [
    "hard",
    "Would you rather be remembered for being kind or for being brilliant?",
  ],
});

const hypo = prompts("en", "random", "hypo", {
  1: ["easy", "If you could add one public holiday, what would it celebrate?"],
  2: [
    "medium",
    "If you ran your city for a year, what is the first thing you would change?",
  ],
  3: ["medium", "If every job paid the same, what would you do?"],
  4: [
    "hard",
    "If nobody could ever lie again, would the world be better or worse?",
  ],
  5: ["easy", "If you could master one skill overnight, which would it be?"],
  6: [
    "medium",
    "If your company had to shut down email for a month, how would work change?",
  ],
  7: [
    "hard",
    "If you could remove one invention from history, which would you remove?",
  ],
  8: ["easy", "If you could live in any decade, which would you choose?"],
  9: [
    "hard",
    "If you had to design a new school subject, what would it teach?",
  ],
  10: [
    "medium",
    "If you woke up as your manager tomorrow, what would you do first?",
  ],
  11: ["easy", "If you could keep any animal as a pet, what would you pick?"],
  12: [
    "medium",
    "If your phone could only run three apps, which would you keep?",
  ],
  13: [
    "medium",
    "If you could send one message to yourself ten years ago, what would it say?",
  ],
  14: [
    "hard",
    "If everyone retired at forty, how would the way we live need to change?",
  ],
  15: [
    "hard",
    "If a machine could do your job perfectly, what would you want to do instead?",
  ],
});

const makan = prompts("en", "random", "makan", {
  1: [
    "easy",
    "Nasi lemak or roti canai: which is the true national breakfast?",
  ],
  2: ["easy", "Is mamak a meal or a lifestyle?"],
  3: ["medium", "Teh tarik or kopi: make the case for one of them."],
  4: ["medium", "Is it fair to judge a hawker stall by how long its queue is?"],
  5: [
    "hard",
    "Should famous street food be allowed to raise its prices like a restaurant?",
  ],
  6: ["easy", "What is the most underrated Malaysian dish?"],
  7: ["medium", "Durian: the king of fruits, or just very loud?"],
  8: ["hard", "Is food delivery killing the kopitiam?"],
  9: [
    "medium",
    "Breakfast, lunch or supper: which is the most important Malaysian meal?",
  ],
  10: ["hard", "Should a dish's recipe change to keep up with modern tastes?"],
  11: [
    "easy",
    "Nasi goreng kampung or nasi goreng pattaya: which one gets your order?",
  ],
  12: [
    "medium",
    "Is it fair for a stall to charge extra for ice in your drink?",
  ],
  13: [
    "easy",
    "Which dish would you order for a friend on their first day in Malaysia?",
  ],
  14: [
    "hard",
    "Should food courts ban single-use plastic, even if prices go up?",
  ],
  15: [
    "medium",
    "Hotel buffet or hawker centre: which is the better place for a celebration?",
  ],
});

const story = prompts("en", "random", "story", {
  1: ["easy", "Tell us about a time a plan fell apart at the last minute."],
  2: ["easy", "Tell us about the best advice you ignored."],
  3: ["medium", "Tell us about a time you changed your mind about someone."],
  4: [
    "medium",
    "Tell us about a moment you felt completely out of your depth.",
  ],
  5: ["hard", "Tell us about a decision you still are not sure was right."],
  6: ["easy", "Tell us about a trip that did not go the way you expected."],
  7: ["medium", "Tell us about a time a stranger helped you."],
  8: ["hard", "Tell us about a failure that turned out to be useful."],
  9: ["medium", "Tell us about the first time you were paid for work."],
  10: [
    "hard",
    "Tell us about a time you had to deliver news nobody wanted to hear.",
  ],
  11: ["easy", "Tell us about the best meal you have ever had."],
  12: ["medium", "Tell us about something you learned the hard way."],
  13: ["easy", "Tell us about a time you got completely lost."],
  14: [
    "hard",
    "Tell us about a time you disagreed with someone you respected, and what happened.",
  ],
  15: [
    "medium",
    "Tell us about a teacher or mentor who changed how you think.",
  ],
});

export const TOPICS_EN: readonly Prompt[] = [
  ...general,
  ...hot,
  ...worst,
  ...eli5,
  ...roast,
  ...pitch,
  ...money,
  ...tech,
  ...wyr,
  ...hypo,
  ...makan,
  ...story,
];
