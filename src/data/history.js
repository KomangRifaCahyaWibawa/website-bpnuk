/**
 * PANDUAN UNTUK PANITIA (CARA MENGGANTI GAMBAR HISTORY):
 *
 * 1. Simpan file foto (.jpg / .webp / .png) ke dalam folder: public/images/history/
 *    Contoh: public/images/history/2001-festival-1.jpg
 *    Gunakan rasio 4:3 (misalnya 1600 x 1200 px) agar foto tidak terpotong aneh di mobile.
 *
 * 2. Pada array `slides` di bawah, ubah item pertama dari type: 'svg' menjadi type: 'image':
 *    {
 *      type: 'image',
 *      src: '/images/history/2001-festival-1.jpg',
 *      alt: 'Suasana Festival Rantau pertama tahun 2001',
 *      caption: '300 peserta berkumpul di London Utara' // opsional
 *    }
 *
 * 3. Setiap chapter memiliki tiga slide: satu ilustrasi/foto utama, satu artefak
 *    (email, tiket, surat, logbook, checklist, poster atau kartu), dan satu kutipan.
 *    Artefak dan kutipan boleh diganti dengan foto asli kapan saja.
 */

export const historyMilestones = [
  {
    year: '1998',
    title: 'A kitchen table in Bloomsbury',
    description:
      "Six Malaysian postgraduate students start a mailing list to share news about Hari Raya prayers, cheap flights home and spare rooms. One of them suggests the name 'Rantau'.",
    note: 'The first email',
    slides: [
      {
        type: 'svg',
        art: 'kitchen',
        alt: 'Illustration of six students gathered around a kitchen table with a desktop computer, mugs and papers.',
        caption: 'Six students, one kitchen table in Bloomsbury.',
      },
      {
        type: 'artifact',
        variant: 'email',
        kicker: 'The first email · 14 April 1998',
        title: 'Sunday lunch, and a name',
        rows: [
          { label: 'From', value: 'farah@…' },
          { label: 'To', value: 'malaysians-in-london@…' },
          { label: 'Subject', value: 'Sunday lunch + a name?' },
        ],
        body:
          "I'm keeping a list of who's around this summer. Reply with your name, your campus and whether you can cook. Someone suggested we call it Rantau.",
        footnote: '23 replies in four days.',
        caption: 'The email that started the list.',
      },
      {
        type: 'quote',
        quote: 'We just wanted to know who else was staying in London that summer.',
        name: 'Farah Aziz',
        detail: 'Founding member · London',
        tone: 'crimson',
        caption: 'The first reply, remembered.',
      },
    ],
  },
  {
    year: '2001',
    title: 'The first Festival Rantau',
    description:
      '300 people squeeze into a borrowed church hall in north London for nasi lemak, a karaoke machine and a homemade wau display.',
    note: '300 people, one hall',
    slides: [
      {
        type: 'svg',
        art: 'hall',
        alt: 'Illustration of a crowded community hall with bunting, food tables, a karaoke microphone and a wau kite.',
        caption: '300 people packed into a borrowed church hall.',
      },
      {
        type: 'artifact',
        variant: 'ticket',
        kicker: 'Festival Rantau · 2001',
        title: 'Admit one',
        subtitle: 'Borrowed church hall · North London',
        details: [
          { label: 'Date', value: 'Sat 18 Aug 2001' },
          { label: 'Entry', value: '£3' },
          { label: 'Included', value: 'Nasi lemak' },
        ],
        footnote: '300 people. One karaoke machine.',
        tone: 'marigold',
        caption: 'The first handmade ticket.',
      },
      {
        type: 'quote',
        quote:
          'We ran out of nasi lemak by 1pm and started calling every auntie we knew.',
        name: 'Kak Ros',
        detail: 'Kitchen lead · 2001 festival',
        tone: 'navy',
        caption: 'The queue that started a tradition.',
      },
    ],
  },
  {
    year: '2006',
    title: 'From London to the whole UK',
    description:
      'Associations in Manchester, Birmingham and Glasgow join. Rantau becomes a network of associations rather than a single club.',
    note: 'A network, not a club',
    slides: [
      {
        type: 'svg',
        art: 'network',
        alt: 'Abstract illustration of glowing nodes connected by dashed lines, representing a growing UK-wide network.',
        caption: 'Manchester, Birmingham and Glasgow join.',
      },
      {
        type: 'artifact',
        variant: 'letter',
        kicker: 'Welcome letter · 2006',
        title: 'Manchester joins the network',
        body:
          'The Rantau mailing list is now a network of associations. If you run a Malaysian society, there is a seat for you at the table.',
        signature: 'The Rantau committee',
        stamp: '2006',
        footnote: 'Birmingham and Glasgow followed within the year.',
        caption: 'A letter sent to every new association.',
      },
      {
        type: 'quote',
        quote:
          'The moment Glasgow picked up the phone, we stopped being a London club.',
        name: 'Founding committee',
        detail: 'Rantau UK · 2006',
        tone: 'navy',
        caption: 'The call that made it national.',
      },
    ],
  },
  {
    year: '2012',
    title: 'The welfare desk opens',
    description:
      'After helping a student through a family emergency, volunteers set up a helpline and a small hardship fund. Both are still running today.',
    note: 'Someone to call',
    slides: [
      {
        type: 'svg',
        art: 'welfare',
        alt: 'Illustration of a calm welfare desk with a telephone, notebook, tea and a caring heart motif.',
        caption: 'The welfare desk opens after one family emergency.',
      },
      {
        type: 'artifact',
        variant: 'log',
        kicker: 'Welfare desk log · 2012',
        title: 'Tuesday, 03:12',
        entries: [
          {
            time: '03:12',
            text: 'Call from a student in Leeds. Family emergency at home. Listened. Booked a flight.',
          },
          {
            time: '09:40',
            text: 'Hardship fund approved. Follow-up call on Thursday.',
          },
        ],
        footnote: 'Names removed. The desk is still open.',
        caption: 'One night from the first logbook.',
      },
      {
        type: 'quote',
        quote: 'Someone stayed on the phone until the sun came up.',
        name: 'Welfare volunteer',
        detail: 'Leeds · 2012',
        tone: 'crimson',
        caption: 'Why the helpline exists.',
      },
    ],
  },
  {
    year: '2017',
    title: 'Arrival Buddy scheme',
    description:
      'Every new Malaysian student who signs up is paired with someone who has already been through their first British winter.',
    note: 'Your first winter',
    slides: [
      {
        type: 'svg',
        art: 'station',
        alt: 'Illustration of two students meeting on a train platform, one with a suitcase, surrounded by autumn leaves.',
        caption: 'New students paired with someone who has been there.',
      },
      {
        type: 'artifact',
        variant: 'checklist',
        kicker: 'Arrival Buddy · first week',
        title: 'You are not doing this alone',
        items: [
          'SIM card and a UK number',
          'GP registration',
          'Bank account',
          'Nearest halal shop',
          'A winter coat that actually works',
        ],
        footnote: 'Ticked off with a buddy, not a leaflet.',
        caption: 'The first-week checklist.',
      },
      {
        type: 'quote',
        quote: 'Your first winter is easier with a friend.',
        name: 'Siti Hajar Kamal',
        detail: 'Students & Youth Director · Leeds',
        tone: 'navy',
        caption: 'The buddy promise.',
      },
    ],
  },
  {
    year: '2020',
    title: 'Rantau@Home',
    description:
      'With the festival cancelled by the pandemic, the team moves everything online. 9,000 people watch the virtual Malam Rantau from their living rooms.',
    note: '9,000 living rooms',
    slides: [
      {
        type: 'svg',
        art: 'laptop',
        alt: 'Illustration of a cosy living room with a laptop showing a grid of friends celebrating together online.',
        caption: 'The festival moves online.',
      },
      {
        type: 'artifact',
        variant: 'poster',
        kicker: 'Rantau@Home · 2020',
        title: 'Malam Rantau',
        subtitle: 'Live from 9,000 living rooms',
        badge: 'LIVE',
        footer: 'One night · one link · the whole network',
        tone: 'navy',
        footnote: 'The festival was cancelled. The community was not.',
        caption: 'The poster that went everywhere.',
      },
      {
        type: 'quote',
        quote:
          'We watched from our sofa in Aberdeen and cried when the kompang started.',
        name: 'Mira',
        detail: 'Member · Aberdeen',
        tone: 'marigold',
        caption: 'Malam Rantau, from home.',
      },
    ],
  },
  {
    year: '2023',
    title: '25 years and a bigger field',
    description:
      'For its 25th anniversary Festival Rantau moves outdoors to Riverside Fields and welcomes 6,000 visitors.',
    note: '6,000 visitors',
    slides: [
      {
        type: 'svg',
        art: 'field',
        alt: 'Illustration of an outdoor festival field with food tents, a stage, string lights and a wau kite in the sky.',
        caption: '25 years, and the festival moves outdoors.',
      },
      {
        type: 'artifact',
        variant: 'ticket',
        kicker: '25th anniversary · 2023',
        title: 'A bigger field',
        subtitle: 'Riverside Fields · London',
        details: [
          { label: 'Visitors', value: '6,000' },
          { label: 'Stalls', value: '48' },
          { label: 'Days', value: '2' },
        ],
        footnote: 'Twenty-five years, one field.',
        tone: 'marigold',
        caption: 'The anniversary ticket.',
      },
      {
        type: 'quote',
        quote:
          'It felt like the whole country had come to the same picnic.',
        name: 'Arvin Raj Selvam',
        detail: 'Festival Director · London',
        tone: 'navy',
        caption: 'A quarter century in one afternoon.',
      },
    ],
  },
  {
    year: '2026',
    title: '42 associations and counting',
    description:
      'Rantau UK now links 42 associations in 7 regional chapters, and is building a new website to welcome the next generation of anak rantau.',
    note: 'The next generation',
    slides: [
      {
        type: 'svg',
        art: 'together',
        alt: 'Illustration of a diverse group of people standing together beneath a connected line of glowing nodes.',
        caption: '42 associations, 7 chapters, one network.',
      },
      {
        type: 'artifact',
        variant: 'card',
        kicker: 'The network today · 2026',
        title: '42 associations. 7 chapters.',
        body:
          'One network, still volunteer-run, still making room for the next person who lands.',
        stats: [
          { value: '5,800+', label: 'members' },
          { value: '42', label: 'associations' },
          { value: '7', label: 'chapters' },
        ],
        footnote: 'The next chapter starts with you.',
        tone: 'marigold',
        caption: 'The network in numbers.',
      },
      {
        type: 'quote',
        quote: 'I found my chapter before I found my flat.',
        name: 'Aina',
        detail: 'Member · Leeds',
        tone: 'crimson',
        caption: 'The next generation arrives.',
      },
    ],
  },
]
