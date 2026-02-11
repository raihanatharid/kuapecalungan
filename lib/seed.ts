import { getDatabase } from './db';

export function seedDatabase() {
  const db = getDatabase();
  
  // Check if data already exists
  const count = db.prepare('SELECT COUNT(*) as count FROM fiqh_topics').get() as { count: number };
  
  if (count.count > 0) {
    console.log('Database already seeded');
    return;
  }

  // Seed fiqh topics
  const topics = [
    {
      title: 'Thaharah (Bersuci)',
      slug: 'thaharah',
      description: 'Panduan lengkap tentang bersuci dalam Islam, termasuk wudhu, mandi wajib, dan tayammum',
      icon: '💧',
      order_index: 1
    },
    {
      title: 'Shalat',
      slug: 'shalat',
      description: 'Tata cara shalat yang benar sesuai syariat Islam',
      icon: '🕌',
      order_index: 2
    },
    {
      title: 'Zakat',
      slug: 'zakat',
      description: 'Ketentuan zakat, nisab, dan cara perhitungannya',
      icon: '💰',
      order_index: 3
    },
    {
      title: 'Puasa',
      slug: 'puasa',
      description: 'Hukum dan tata cara puasa Ramadhan serta puasa sunnah',
      icon: '🌙',
      order_index: 4
    },
    {
      title: 'Nikah',
      slug: 'nikah',
      description: 'Syarat dan rukun pernikahan dalam Islam',
      icon: '💍',
      order_index: 5
    },
    {
      title: 'Muamalah',
      slug: 'muamalah',
      description: 'Transaksi dan interaksi sosial dalam Islam',
      icon: '🤝',
      order_index: 6
    }
  ];

  const insertTopic = db.prepare('INSERT INTO fiqh_topics (title, slug, description, icon, order_index) VALUES (?, ?, ?, ?, ?)');
  
  for (const topic of topics) {
    insertTopic.run(topic.title, topic.slug, topic.description, topic.icon, topic.order_index);
  }

  // Seed sample Q&A for Thaharah
  const qaData = [
    {
      topic_id: 1,
      question: 'Apa saja rukun wudhu?',
      answer: 'Rukun wudhu ada 6: 1) Niat, 2) Membasuh muka, 3) Membasuh kedua tangan sampai siku, 4) Mengusap sebagian kepala, 5) Membasuh kedua kaki sampai mata kaki, 6) Tertib (berurutan).'
    },
    {
      topic_id: 1,
      question: 'Apa yang membatalkan wudhu?',
      answer: 'Yang membatalkan wudhu antara lain: keluar sesuatu dari qubul atau dubur, hilang akal (tidur, pingsan, mabuk), bersentuhan kulit antara laki-laki dan perempuan yang bukan mahram, menyentuh kemaluan dengan telapak tangan.'
    },
    {
      topic_id: 2,
      question: 'Berapa rakaat shalat fardhu sehari semalam?',
      answer: 'Shalat fardhu sehari semalam ada 17 rakaat: Subuh 2 rakaat, Dzuhur 4 rakaat, Ashar 4 rakaat, Maghrib 3 rakaat, Isya 4 rakaat.'
    },
    {
      topic_id: 2,
      question: 'Apa saja rukun shalat?',
      answer: 'Rukun shalat ada 13: Niat, takbiratul ihram, berdiri bagi yang mampu, membaca Al-Fatihah, ruku dengan thuma\'ninah, i\'tidal, sujud dua kali dengan thuma\'ninah, duduk di antara dua sujud, duduk tasyahud akhir, membaca tasyahud akhir, membaca shalawat kepada Nabi, salam, dan tertib.'
    }
  ];

  const insertQA = db.prepare('INSERT INTO fiqh_qa (topic_id, question, answer) VALUES (?, ?, ?)');
  
  for (const qa of qaData) {
    insertQA.run(qa.topic_id, qa.question, qa.answer);
  }

  console.log('Database seeded successfully');
}
