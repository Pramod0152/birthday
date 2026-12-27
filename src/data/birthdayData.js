// Edit everything here. Put your own photos in /public/photos and use '/photos/name.jpg'.
const u = id => `https://images.unsplash.com/photo-${id}?w=800&q=75&auto=format`
const ids = ['1518199266791-5375a83190b7','1516589178581-6cd7833ae3b2','1522673607200-164d1b6ce486','1501901609772-df0848060b33','1474552226712-ac0f0961a954','1506905925346-21bda4d32df4','1495474472287-4d71bcdd2085','1490750967868-88aa4486c946','1470252649378-9c29740c9fa8','1464349095431-e9a21285b5f3','1500530855697-b586d89ba3ee','1529333166437-7750a6dd5a70']
const captions = [['Us','My favourite place is next to you.'],['That evening','Neither of us wanted to go home.'],['Hand in hand','I still notice every time.'],['Golden hour','You made an ordinary day glow.'],['Close','Quiet, and completely enough.'],['Someday trip','A view I want to see with you.'],['Coffee date','It went cold because we kept talking.'],['Flowers','They reminded me of you.'],['Sunrise','Worth waking up for.'],['Cake','Saving you the biggest slice.'],['The road','Anywhere, if you are coming.'],['Laughing','The sound I love most.']]
export default {
  name: 'Salina', fullName: 'Salina Thapa', from: 'Pramod',
  letterDate: 'On your 25th birthday',
  letter: [
    'Twenty-five years ago the world quietly got better, and it had no idea yet. I am so grateful that somewhere along the way, your story found mine.',
    'A quarter of a century has made you who you are: kind when nobody is watching, stubborn about the things that matter, and able to turn a bad day around with one laugh.',
    'I love the big moments with you, but I love the small ones more: your messages in the middle of the day, the way you tell a story, how home feels closer when you are near.',
    'This year I hope you are gentle with yourself and brave with your dreams. I will be right here, cheering the loudest. Happy birthday, my love.'
  ],
  photos: ids.map((id,i)=>({src:u(id), title:captions[i][0], date:`Memory ${i+1}`, short:captions[i][1], note:`${captions[i][1]} Write the real story of this photo here, Pramod: where you were and what she said.`})),
  stickies: ['Reason #1: your laugh.','Reason #2: you care about the little things.','Reason #3: you make me want to be better.','P.S. You look lovely today.'],
  timeline: [
    {chapter:'Where we started', title:'The first hello', date:'Add a date', text:'I did not know then how much this person would mean to me.', src:u(ids[1])},
    {chapter:'Little adventures', title:'Getting happily lost', date:'Add a date', text:'The plan fell apart and it became one of my favourite days.', src:u(ids[10])},
    {chapter:'My favourite moments of you', title:'You, unposed', date:'Add a date', text:'When you forget anyone is looking and just shine.', src:u(ids[8])}
  ],
  loves: ['Your smile','How you listen','Your honesty','The way you say my name','Your courage','Your silly side','How you care','Just you']
}
