-- Run in Supabase: SQL Editor > New query > paste > Run. Safe to run more than once.
-- One row holds all the editable text. Existing edits are kept if you re-run this.

create table if not exists public.config_birthday (
  id integer primary key default 1 check (id = 1),

  -- Landing page
  landing_title text not null default 'Happy Birthday',
  landing_name text not null default 'Mero Mutu',
  surprise_button text not null default 'Surprise',

  -- Question popup (answers are separated by commas)
  question_title text not null default 'What do I call you mostly, you only have 3 chance if you didn''t make it right there''s nothing to see 😂',
  question_answers text not null default 'Sanu, Mutu, Maya',
  right_text text not null default 'That''s my girl HEHE',
  wrong_text text not null default 'Arey, Anyways aaja birthday ko din xut diye',

  -- Envelope
  envelope_intro text not null default 'A little letter for',
  envelope_title text not null default 'Mero Mutu',
  envelope_card_text text not null default 'For Salina',

  -- Letter (letter_body is HTML from the editor)
  letter_greeting text not null default 'My dearest Salina,',
  letter_body text not null default '<p>Twenty-five years ago the world quietly got better, and it had no idea yet. I am so grateful that somewhere along the way, your story found mine.</p><p>A quarter of a century has made you who you are: kind when nobody is watching, stubborn about the things that matter, and able to turn a bad day around with one laugh.</p><p>I love the big moments with you, but I love the small ones more: your messages in the middle of the day, the way you tell a story, how home feels closer when you are near.</p><p>This year I hope you are gentle with yourself and brave with your dreams. I will be right here, cheering the loudest. Happy birthday, my love.</p>',
  letter_regards text not null default E'Yours always,\nPramod',

  -- Gallery
  gallery_label text not null default 'Birthday Moments',
  gallery_title text not null default 'Little pieces of us'
);

insert into public.config_birthday (id) values (1) on conflict (id) do nothing;

-- Open access without login, same as the gallery.
alter table public.config_birthday disable row level security;
grant select, insert, update on public.config_birthday to anon, authenticated;
