# Salina 25

npm install
npm run dev

Edit `src/data/birthdayData.js`. Music: `public/audio/song.mp3`

## Gallery setup (Supabase)

1. In Supabase, create the `gallery_images` table (`id` uuid PK, `url` text, `order` int4 default 0, `note` text nullable) and a public storage bucket named `birthday-gallery` — or just paste `supabase/gallery.sql` into SQL Editor and press Run.
2. Put your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` and restart `npm run dev`.
3. Run `supabase/config.sql` in the SQL Editor, then open `/admin/config` to edit the text on every page.
4. Open `/admin/gallery` to upload, edit notes, reorder, or delete photos. They show up at `/gallery` and on the last birthday page.
