import data from "./birthdayData";

// Used when Supabase isn't connected or can't be reached.
// Keys match the columns of config_birthday (supabase/config.sql).
export const DEFAULT_CONFIG = {
  landing_title: "Happy Birthday",
  landing_name: "Mero Mutu",
  surprise_button: "Surprise",
  question_title:
    "What do I call you mostly, you only have 3 chance if you didn't make it right there's nothing to see 😂",
  question_answers: "Sanu, Mutu, Maya",
  right_text: "That's my girl HEHE",
  wrong_text: "Arey, Anyways aaja birthday ko din xut diye",
  envelope_intro: "A little letter for",
  envelope_title: "Mero Mutu",
  envelope_card_text: `For ${data.name}`,
  letter_greeting: `My dearest ${data.name},`,
  letter_body: data.letter.map((p) => `<p>${p}</p>`).join(""),
  letter_regards: `Yours always,\n${data.from}`,
  gallery_label: "Birthday Moments",
  gallery_title: "Little pieces of us",
};

export type BirthdayConfig = typeof DEFAULT_CONFIG;
