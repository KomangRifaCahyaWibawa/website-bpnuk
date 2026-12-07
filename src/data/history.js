/**
 * PANDUAN UNTUK PANITIA (CARA MENGGANTI GAMBAR HISTORY):
 *
 * 1. Simpan file foto (.jpg / .webp / .png) ke dalam folder: public/images/history/
 *    Contoh: public/images/history/2001-festival-1.jpg
 *    Gunakan rasio 4:3 (misalnya 1600 x 1200 px) agar foto tidak terpotong aneh di mobile.
 *
 * 2. Pada array `slides` di bawah, ubah item dari type: 'svg' menjadi type: 'image':
 *    {
 *      type: 'image',
 *      src: '/images/history/2001-festival-1.jpg',
 *      alt: 'Suasana Festival Rantau pertama tahun 2001',
 *      caption: '300 peserta berkumpul di London Utara' // opsional
 *    }
 *
 * 3. Setiap chapter sebaiknya tetap memiliki 3 slide. Slide SVG bawaan bisa dipakai
 *    sebagai placeholder sampai foto asli tersedia.
 *
 * CATATAN: untuk slide type 'svg', properti `focus` ('full' | 'left' | 'center' | 'right')
 * mengatur potongan ilustrasi. Boleh dihapus — defaultnya 'full'.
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
        focus: 'full',
        alt: 'Illustration of six students gathered around a kitchen table with a desktop computer, mugs and papers.',
        caption: 'Six students, one kitchen table in Bloomsbury.',
      },
      {
        type: 'svg',
        art: 'kitchen',
        focus: 'left',
        alt: 'Detail of the student kitchen: a window, mugs and the first shared desk.',
        caption: 'The mailing list starts over cheap tea.',
      },
      {
        type: 'svg',
        art: 'kitchen',
        focus: 'right',
        alt: 'Detail of the kitchen table with letters, a computer and the suggestion of the name Rantau.',
        caption: 'One of them suggests the name Rantau.',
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
        focus: 'full',
        alt: 'Illustration of a crowded community hall with bunting, food tables, a karaoke microphone and a wau kite.',
        caption: '300 people packed into a borrowed church hall.',
      },
      {
        type: 'svg',
        art: 'hall',
        focus: 'left',
        alt: 'Detail of the festival food table and karaoke corner in a community hall.',
        caption: 'Nasi lemak, karaoke and a homemade wau.',
      },
      {
        type: 'svg',
        art: 'hall',
        focus: 'right',
        alt: 'Detail of the crowd and the wau kite hanging above the hall.',
        caption: 'The first Festival Rantau, north London.',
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
        focus: 'full',
        alt: 'Abstract illustration of glowing nodes connected by dashed lines, representing a growing UK-wide network.',
        caption: 'Manchester, Birmingham and Glasgow join.',
      },
      {
        type: 'svg',
        art: 'network',
        focus: 'left',
        alt: 'Detail of connected community nodes on the network diagram.',
        caption: 'From one club to a network of associations.',
      },
      {
        type: 'svg',
        art: 'network',
        focus: 'center',
        alt: 'Detail of the central Rantau emblem inside the network diagram.',
        caption: 'A network, not a club.',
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
        focus: 'full',
        alt: 'Illustration of a calm welfare desk with a telephone, notebook, tea and a caring heart motif.',
        caption: 'The welfare desk opens after one family emergency.',
      },
      {
        type: 'svg',
        art: 'welfare',
        focus: 'left',
        alt: 'Detail of the heart motif and the volunteer listening at the welfare desk.',
        caption: 'A helpline and a small hardship fund.',
      },
      {
        type: 'svg',
        art: 'welfare',
        focus: 'right',
        alt: 'Detail of the desk with a telephone, notebook and a warm cup of tea.',
        caption: 'Someone to call, tea included.',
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
        focus: 'full',
        alt: 'Illustration of two students meeting on a train platform, one with a suitcase, surrounded by autumn leaves.',
        caption: 'New students paired with someone who has been there.',
      },
      {
        type: 'svg',
        art: 'station',
        focus: 'left',
        alt: 'Detail of the station platform, clock and the first arrival.',
        caption: 'A first British winter, shared.',
      },
      {
        type: 'svg',
        art: 'station',
        focus: 'right',
        alt: 'Detail of the two students meeting beside a suitcase on the platform.',
        caption: 'Met at the station, not left to figure it out alone.',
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
        focus: 'full',
        alt: 'Illustration of a cosy living room with a laptop showing a grid of friends celebrating together online.',
        caption: 'The festival moves online.',
      },
      {
        type: 'svg',
        art: 'laptop',
        focus: 'left',
        alt: 'Detail of the living room lamp and the laptop screen glow.',
        caption: '9,000 living rooms tuned in.',
      },
      {
        type: 'svg',
        art: 'laptop',
        focus: 'center',
        alt: 'Detail of the laptop screen showing a grid of friends at Malam Rantau.',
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
        focus: 'full',
        alt: 'Illustration of an outdoor festival field with food tents, a stage, string lights and a wau kite in the sky.',
        caption: '25 years, and the festival moves outdoors.',
      },
      {
        type: 'svg',
        art: 'field',
        focus: 'left',
        alt: 'Detail of the outdoor festival tents and the wau kite above the field.',
        caption: 'Riverside Fields, 6,000 visitors.',
      },
      {
        type: 'svg',
        art: 'field',
        focus: 'right',
        alt: 'Detail of the festival stage and the string lights in the evening.',
        caption: 'A bigger field for a bigger family.',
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
        focus: 'full',
        alt: 'Illustration of a diverse group of people standing together beneath a connected line of glowing nodes.',
        caption: '42 associations, 7 chapters, one network.',
      },
      {
        type: 'svg',
        art: 'together',
        focus: 'left',
        alt: 'Detail of the group of people standing together beneath the connected nodes.',
        caption: 'The next generation of anak rantau.',
      },
      {
        type: 'svg',
        art: 'together',
        focus: 'right',
        alt: 'Detail of the wau kite and the connected line of glowing nodes above the group.',
        caption: 'Building a new home for the story.',
      },
    ],
  },
]
