// Demo stories — the 12 stories from the fixed-UI demo, exactly as listed
// there (Bengali + English titles, authors, genres, ratings, coin prices,
// chapter counts, cover gradients c1/c2, motif, free flag, month).
// `free: true` = Chapter 1 free badge in the demo (stories 1, 4, 9).
// Library shows 27 stories in total (12 demo + 15 samples) so the month
// groups match the approved layout: Dec 6 / Nov 6 / Oct 7 / Sep 8.
export const DEMO_STORIES = [
  { id: 1, title: 'চাঁদের আলোয় শেষ ট্রেন', author: 'রাহাত হাসান', genre: 'mystery', rating: 4.9, unlockCoins: 50, chapters: 24, c1: '#1D4A72', c2: '#0D2742', motif: 'moon', free: true, month: 12, synopsis: 'When the last midnight train left the station, no one knew this journey would change a life. Moonlight, an empty carriage, and one unknown passenger — the story begins exactly where everyone thought it had ended.' },
  { id: 2, title: 'নদীর ধারে ছোট্ট বাড়ি', author: 'মেহজাবিন আক্তার', genre: 'romance', rating: 4.8, unlockCoins: 40, chapters: 18, c1: '#B85F3A', c2: '#6B2D18', motif: 'sun', month: 12, synopsis: 'A small house by the river, two strangers, and a monsoon that keeps them under one roof just long enough to change everything.' },
  { id: 3, title: 'পুরান ঢাকার গলি', author: 'তানভীর রহমান', genre: 'thriller', rating: 4.9, unlockCoins: 60, chapters: 31, c1: '#403873', c2: '#1A1538', motif: 'lamp', month: 12, synopsis: 'In the old lanes of Dhaka, a missing notebook pulls a young reporter into a trail nobody wants followed.' },
  { id: 4, title: 'বৃষ্টিভেজা বিকেল', author: 'সুমাইয়া নূর', genre: 'romance', rating: 4.7, unlockCoins: 35, chapters: 15, c1: '#247A74', c2: '#0F3F3C', motif: 'rain', free: true, month: 12, synopsis: 'A rain-soaked afternoon, a shared umbrella, and a conversation that was supposed to last five minutes.' },
  { id: 5, title: 'The Last Lighthouse', author: 'Arif Chowdhury', genre: 'adventure', rating: 4.8, unlockCoins: 55, chapters: 27, c1: '#96671F', c2: '#4A2F0D', motif: 'lamp', month: 11, synopsis: 'The last lighthouse keeper on the coast guards a light that has not gone out in forty years — until the night it does.' },
  { id: 6, title: 'হারানো চিঠি', author: 'ফারহানা ইসলাম', genre: 'drama', rating: 4.6, unlockCoins: 30, chapters: 12, c1: '#7A3560', c2: '#3D1830', motif: 'moon', month: 11, synopsis: 'A letter found inside an old book leads to a house no one visits — and a name no one says aloud.' },
  { id: 7, title: 'মেঘের ওপারে গ্রাম', author: 'কবির হোসেন', genre: 'fantasy', rating: 4.9, unlockCoins: 65, chapters: 36, c1: '#26784A', c2: '#103D22', motif: 'sun', month: 11, synopsis: 'Beyond the clouds there is a village where the rain falls upwards — and a boy who must find out why.' },
  { id: 8, title: 'Midnight in Motijheel', author: 'Nusrat Jahan', genre: 'thriller', rating: 4.7, unlockCoins: 45, chapters: 21, c1: '#3D4C5E', c2: '#1A2430', motif: 'rain', month: 11, synopsis: 'At midnight in Motijheel, a phone rings in an empty office — and the voice on the other end knows her name.' },
  { id: 9, title: 'শিউলি ফুলের গন্ধ', author: 'অনন্যা দাস', genre: 'romance', rating: 4.8, unlockCoins: 38, chapters: 16, c1: '#AD4A70', c2: '#571F3A', motif: 'sun', free: true, month: 10, synopsis: 'The scent of shiuli flowers brings back a courtyard, a grandmother, and a promise made one autumn morning.' },
  { id: 10, title: 'অন্ধকারের যাত্রী', author: 'রাহাত হাসান', genre: 'horror', rating: 4.6, unlockCoins: 42, chapters: 19, c1: '#2C2C3A', c2: '#0C0C14', motif: 'moon', month: 10, synopsis: 'A night bus, a passenger who never gets off, and a ticket that was printed fifty years ago.' },
  { id: 11, title: 'কাগজের নৌকা', author: 'মেহজাবিন আক্তার', genre: 'drama', rating: 4.9, unlockCoins: 33, chapters: 14, c1: '#3578BD', c2: '#173F6B', motif: 'rain', month: 10, synopsis: 'A paper boat carries a wish down the river — and years later, someone finds it far from home.' },
  { id: 12, title: "The Clockmaker's Secret", author: 'Arif Chowdhury', genre: 'mystery', rating: 4.8, unlockCoins: 58, chapters: 29, c1: '#6B5626', c2: '#33280F', motif: 'lamp', month: 10, synopsis: 'Every clock in the old shop stopped at the same minute. The clockmaker knows why — and he is not telling.' },
];

// Demo chapter titles (demo chTitles) — shown for the first 5 chapters.
export const CHAPTER_TITLES = {
  en: ['Where it begins', 'The unknown passenger', 'The midnight signal', 'The lost ticket', 'The last station'],
  bn: ['শুরুটা যেখানে', 'অজানা যাত্রী', 'মাঝরাতের সিগন্যাল', 'হারানো টিকিট', 'শেষ স্টেশন'],
};

// Demo synopsis (demo `syn`) for story 1, in both languages.
export const DEMO_SYNOPSIS = {
  en: 'When the last midnight train left the station, no one knew this journey would change a life. Moonlight, an empty carriage, and one unknown passenger — the story begins exactly where everyone thought it had ended.',
  bn: 'মাঝরাতের শেষ ট্রেনটা যখন স্টেশন ছাড়ল, তখনো কেউ জানত না — এই যাত্রাটা কারো জীবন বদলে দেবে। চাঁদের আলো, ফাঁকা কামরা, আর একজন অজানা যাত্রী… গল্পটা শুরু হয় সেখান থেকেই, যেখানে সবাই ভেবেছিল সব শেষ।',
};

// Demo reader text (demo viewReader) — the opening of story 1.
export const READER_OPENING = [
  'রাত তখন প্রায় বারোটা। স্টেশনের ঘড়িটা থেমে ছিল ঠিক এগারোটা ঊনষাটে — যেন সময় নিজেই অপেক্ষা করছিল কারো জন্য।',
  'আরিফ প্ল্যাটফর্মে দাঁড়িয়ে চাঁদের দিকে তাকাল। শেষ ট্রেনটা আসার কথা ছিল আধঘণ্টা আগে। ঠিক তখনই দূরে শোনা গেল হুইসেলের শব্দ — কিন্তু ট্রেনটা এল উল্টো দিক থেকে, যেদিকে কোনো লাইনই নেই।',
  'দরজা খুলতেই দেখা গেল, পুরো কামরা ফাঁকা। শুধু জানালার পাশের সিটে বসে আছে একজন — যার মুখটা হুবহু আরিফের নিজের মতো।',
];

// Sample entries that fill the Library to 27 (Dec +2, Nov +2, Oct +3,
// Sep +8 on top of the 12 demo stories: Dec 6 / Nov 6 / Oct 7 / Sep 8).
const SAMPLE_COLORS = [
  ['#375534', '#1A2E1A'], ['#5B4A8A', '#2A2145'], ['#2E6B5E', '#14382F'],
  ['#8A5A3A', '#452A18'], ['#4A5A9A', '#222A4D'],
];
const SAMPLE_MOTIFS = ['moon', 'sun', 'rain', 'lamp'];
const SAMPLES = [
  ['The Haunted House', 'Saba Rahman', 'horror', 4.7, 12, 45],
  ["The River's Friend", 'Rahim Uddin', 'drama', 4.9, 12, 38],
  ['Little One', 'Olivia Chow', 'drama', 4.6, 11, 32],
  ['The Silent Valley', 'Tanvir Hasan', 'thriller', 4.6, 11, 48],
  ['A Winter Promise', 'Nusrat Jahan', 'romance', 4.8, 10, 36],
  ['The Last Train', 'Shahriar Kabir', 'mystery', 4.5, 10, 52],
  ['Garden of Echoes', 'Mitu Roy', 'drama', 4.7, 10, 41],
  ['The Clockmaker', 'Ariful Islam', 'fantasy', 4.8, 9, 55],
  ['Rain on Tin Roofs', 'Saba Rahman', 'drama', 4.9, 9, 34],
  ['The Seventh Door', 'Tanvir Hasan', 'horror', 4.6, 9, 47],
  ['Letters from Dhaka', 'Tania Akter', 'romance', 4.7, 9, 39],
  ['The Old Library', 'Rahim Uddin', 'mystery', 4.8, 9, 50],
  ['Songs of the River', 'Nusrat Jahan', 'drama', 4.6, 9, 31],
  ['The Star Weaver', 'Olivia Chow', 'fantasy', 4.7, 9, 58],
  ['A Cup of Rain', 'Mitu Roy', 'drama', 4.5, 9, 29],
];

export const LIBRARY_STORIES = [
  ...DEMO_STORIES,
  ...SAMPLES.map(([title, author, genre, rating, month, coins], i) => ({
    id: `sample-${i + 1}`,
    title,
    author,
    genre,
    rating,
    unlockCoins: coins,
    chapters: 10 + (i % 15),
    c1: SAMPLE_COLORS[i % SAMPLE_COLORS.length][0],
    c2: SAMPLE_COLORS[i % SAMPLE_COLORS.length][1],
    motif: SAMPLE_MOTIFS[i % SAMPLE_MOTIFS.length],
    month,
    sample: true,
    synopsis: '',
  })),
];

export const MONTH_LABELS = { 12: 'December', 11: 'November', 10: 'October', 9: 'September' };

// Demo banners (in demo order): story 1 = New this week, story 3 =
// Trending #1, story 2 = Editor's pick. Images are the exact photos
// embedded in the demo file, saved under assets/.
export const BANNERS = [
  { image: require('../../assets/banner-1.jpg'), storyId: 1, tagKey: 'tagNew' },
  { image: require('../../assets/banner-2.jpg'), storyId: 3, tagKey: 'tagTrend' },
  { image: require('../../assets/banner-3.jpg'), storyId: 2, tagKey: 'tagPick' },
];

export function storyById(id) {
  return LIBRARY_STORIES.find((s) => s.id === id) || DEMO_STORIES[0];
}

export function chapterText(story, chapter) {
  if (story.id === 1 && chapter === 1) return READER_OPENING.join('\n\n');
  const syn = story.synopsis || story.title;
  return `Chapter ${chapter}\n\n${syn}\n\n(This is demo text. Full chapter text comes from Firestore, collection "chapters", document "${story.id}/chapter-${chapter}".)`;
}
