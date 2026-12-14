export const WEDDING_DATA = {
  title: "Damarwulan & Dewi Anjasmara",
  subtitle: "Royal Majapahit Heritage",
  shortNames: "Damarwulan & Anjasmara",
  monogram: "D & A",
  dateISO: "2027-02-14T08:00:00+07:00",
  dateDisplay: "Minggu, 14 Februari 2027",
  dateShort: "14 . 02 . 2027",
  city: "Trowulan, Mojokerto",
  hashtag: "#DamarwulanAnjasmara2027",

  groom: {
    nickname: "Damarwulan",
    fullName: "Raden Damarwulan, S.Ars.",
    order: "Putra Pertama dari",
    father: "K.R.T. Hadiwijaya Kusuma",
    mother: "R.Ay. Sekar Kedaton",
    instagram: "@damarwulan.wijaya",
    instagramUrl: "https://instagram.com",
    bio: "Menemukan keteduhan dalam setiap langkah yang dituntun doa dan keluhuran budi.",
    image: "/images/groom-damarwulan.jpg",
  },

  bride: {
    nickname: "Anjasmara",
    fullName: "Dewi Anjasmara, M.Sn.",
    order: "Putri Bungsu dari",
    father: "K.R.M.T. Patih Logender",
    mother: "R.Ay. Kencono Wungu",
    instagram: "@dewi.anjasmara",
    instagramUrl: "https://instagram.com",
    bio: "Menjaga kelembutan warisan leluhur sembari menenun harapan di bawah naungan kasih.",
    image: "/images/bride-anjasmara.jpg",
  },

  verse: {
    arabic:
      "وَمِن كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُونَ",
    translation:
      "Dan segala sesuatu Kami ciptakan berpasang-pasangan supaya kamu mengingat kebesaran Allah.",
    source: "QS. Adz-Dzariyat : 49",
  },

  events: [
    {
      id: "akad",
      title: "Akad Nikah",
      javaneseLabel: "Ijab Qobul",
      date: "Minggu, 14 Februari 2027",
      time: "08.00 – 10.00 WIB",
      startISO: "20270214T010000Z",
      endISO: "20270214T030000Z",
      venue: "Pendopo Agung Kraton Majapahit",
      address:
        "Jl. Pendopo Agung No. 1, Nglinguk, Trowulan, Kabupaten Mojokerto, Jawa Timur 61362",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Pendopo+Agung+Trowulan+Mojokerto",
      dressCode: "Busana Tradisional Jawa / Batik Gelap & Emas",
    },
    {
      id: "resepsi",
      title: "Resepsi Pernikahan",
      javaneseLabel: "Walimatul Ursy",
      date: "Minggu, 14 Februari 2027",
      time: "11.00 – 14.00 WIB",
      startISO: "20270214T040000Z",
      endISO: "20270214T070000Z",
      venue: "Sasana Budaya Surya Majapahit",
      address:
        "Kompleks Pendopo Agung Trowulan, Kabupaten Mojokerto, Jawa Timur 61362",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Pendopo+Agung+Trowulan+Mojokerto",
      dressCode: "Kebaya / Batik Formal bernuansa Obsidian, Sogan & Emas",
    },
  ],

  livestream: {
    date: "Minggu, 14 Februari 2027",
    time: "Mulai Pukul 08.00 WIB",
    youtubeUrl: "https://www.youtube.com",
    instagramUrl: "https://www.instagram.com",
    description:
      "Bagi sanak saudara dan sahabat yang berhalangan hadir secara langsung, doa restu Anda tetap dapat menyertai momen sakral kami melalui siaran langsung.",
  },

  loveStory: [
    {
      chapter: "Babak I",
      title: "Titik Temu",
      year: "2022",
      location: "Surakarta & Yogyakarta",
      excerpt:
        "Seperti bayang wayang yang pertama kali menyentuh kelir oleh cahaya blencong, pertemuan kami berawal dari pameran arsitektur dan seni ukir Majapahit. Dari percakapan singkat tentang filosofi Surya Majapahit, tumbuh rasa yang tenang dan bersahaja.",
    },
    {
      chapter: "Babak II",
      title: "Ikatan Janji",
      year: "2025",
      location: "Trowulan, Mojokerto",
      excerpt:
        "Di bawah teduhnya pendopo kayu jati dan restu kedua keluarga besar, cincin lamaran disematkan sebagai tanda kesungguhan hati. Bukan sekadar menyatukan dua nama, melainkan merajut dua keluarga dalam satu ikatan luhur.",
    },
    {
      chapter: "Babak III",
      title: "Menuju Pelaminan",
      year: "2027",
      location: "Pendopo Agung Majapahit",
      excerpt:
        "Kini tirai babak baru segera terbuka. Dengan penuh syukur dan kerendahan hati, kami memohon doa restu agar langkah menuju mahligai rumah tangga senantiasa diberkahi sakinah, mawaddah, wa rahmah.",
    },
  ],

  gallery: [
    {
      id: "g7",
      src: "/images/gallery/gallery-07.jpg",
      alt: "Momen sakral Akad Nikah dan Ijab Qobul Raden Damarwulan bersama Dewi Anjasmara di Pendopo Agung",
      caption: "Sakralnya Ijab Qobul",
      category: "prosesi" as const,
      aspect: "aspect-[3/4]",
      position: "object-top",
    },
    {
      id: "g8",
      src: "/images/gallery/gallery-08.jpg",
      alt: "Prosesi adat Panggih Balangan Gantal daun sirih oleh Damarwulan dan Dewi Anjasmara",
      caption: "Panggih: Balangan Gantal",
      category: "prosesi" as const,
      aspect: "aspect-[3/4]",
      position: "object-top",
    },
    {
      id: "g9",
      src: "/images/gallery/gallery-09.jpg",
      alt: "Dewi Anjasmara berlutut dalam prosesi Sungkeman penuh haru memohon doa restu Ibu dan Bapak",
      caption: "Sungkeman Bakti Mempelai Wanita",
      category: "prosesi" as const,
      aspect: "aspect-[3/4]",
      position: "object-top",
    },
    {
      id: "g10",
      src: "/images/gallery/gallery-10.jpg",
      alt: "Damarwulan dan Dewi Anjasmara bersimpuh bersama dalam prosesi Sungkeman di hadapan kedua orang tua",
      caption: "Restu Luhur Orang Tua",
      category: "prosesi" as const,
      aspect: "aspect-[3/4]",
      position: "object-top",
    },
    {
      id: "g11",
      src: "/images/gallery/gallery-11.jpg",
      alt: "Tawa bahagia Damarwulan dan Dewi Anjasmara di serambi ukiran kayu jati Pendopo Agung",
      caption: "Tawa Bahagia di Serambi Pendopo",
      category: "potret" as const,
      aspect: "aspect-[3/4]",
      position: "object-top",
    },
    {
      id: "g12",
      src: "/images/gallery/gallery-12.jpg",
      alt: "Tatapan hangat penuh kasih Damarwulan dan Dewi Anjasmara bermandikan cahaya lilin",
      caption: "Lentera Kasih di Pendopo Agung",
      category: "potret" as const,
      aspect: "aspect-[3/4]",
      position: "object-top",
    },
    {
      id: "g1",
      src: "/images/gallery/gallery-01.jpg",
      alt: "Raden Damarwulan dan Dewi Anjasmara saling bertatap penuh kasih di bawah gebyok ukiran jati",
      caption: "Tatap Kasih di Gerbang Gebyok",
      category: "potret" as const,
      aspect: "aspect-[3/4]",
      position: "object-top",
    },
    {
      id: "g2",
      src: "/images/gallery/gallery-02.jpg",
      alt: "Genggaman tangan mempelai mengenakan cincin pernikahan, inai, roncean melati, dan keris pusaka",
      caption: "Ikatan Janji & Roncean Melati",
      category: "prosesi" as const,
      aspect: "aspect-[3/4]",
      position: "object-center",
    },
    {
      id: "g3",
      src: "/images/gallery/gallery-03.jpg",
      alt: "Potret Dewi Anjasmara berbusana kebaya beludru hitam sulam emas dan hijab pengantin Jawa santun",
      caption: "Keanggunan Dewi Anjasmara",
      category: "potret" as const,
      aspect: "aspect-[3/4]",
      position: "object-top",
    },
    {
      id: "g4",
      src: "/images/gallery/gallery-04.jpg",
      alt: "Potret Raden Damarwulan mengenakan beskap beludru sulam emas, blangkon, dan keris pusaka",
      caption: "Kewibawaan Raden Damarwulan",
      category: "potret" as const,
      aspect: "aspect-[3/4]",
      position: "object-top",
    },
    {
      id: "g5",
      src: "/images/gallery/gallery-05.jpg",
      alt: "Pendopo Agung Joglo bermandikan cahaya lampu gantung kristal dan lentera bunga melati",
      caption: "Pendopo Agung Kraton Majapahit",
      category: "potret" as const,
      aspect: "aspect-[4/3]",
      position: "object-center",
    },
    {
      id: "g6",
      src: "/images/gallery/gallery-06.jpg",
      alt: "Potret kebesaran Damarwulan dan Dewi Anjasmara berlatar Surya Majapahit dan Gunungan",
      caption: "Mahkota Surya & Warisan Wilwatikta",
      category: "potret" as const,
      aspect: "aspect-[4/3]",
      position: "object-top",
    },
  ],

  banks: [
    {
      id: "bca",
      bankName: "Bank Central Asia (BCA)",
      shortName: "BCA",
      accountNumber: "8290 4417 2027",
      rawNumber: "829044172027",
      holder: "Raden Damarwulan",
      accent: "from-[#211C16] via-[#2D2418] to-[#16120E]",
    },
    {
      id: "bri",
      bankName: "Bank Rakyat Indonesia (BRI)",
      shortName: "BRI",
      accountNumber: "0341 0108 9921 504",
      rawNumber: "034101089921504",
      holder: "Dewi Anjasmara",
      accent: "from-[#1D1813] via-[#322517] to-[#14100D]",
    },
  ],

  giftAddress: {
    recipient: "Raden Damarwulan & Dewi Anjasmara",
    phone: "+62 812-3456-7890",
    address:
      "Dalem Hadiwijaya, Jl. Majapahit Agung No. 27, Trowulan, Mojokerto, Jawa Timur 61362",
  },

  giftRegistry: [
    {
      id: "gift-1",
      name: "Set Peralatan Teh Keramik Sogan & Emas",
      category: "Ruang Tamu",
      note: "6 cangkir + teko porselen motif batik parang",
      status: "Tersedia",
    },
    {
      id: "gift-2",
      name: "Kain Batik Tulis Lasem & Solo Heritage",
      category: "Busana & Warisan",
      note: "Motif Sido Mukti atau Truntum untuk koleksi keluarga",
      status: "Tersedia",
    },
    {
      id: "gift-3",
      name: "Lampu Meja Kuningan Ukir Klasik",
      category: "Dekorasi Rumah",
      note: "Nuansa cahaya warm amber untuk ruang keluarga",
      status: "Tersedia",
    },
    {
      id: "gift-4",
      name: "Mesin Espresso & Penggiling Kopi",
      category: "Dapur & Sajian",
      note: "Warna hitam matte atau brushed brass",
      status: "Tersedia",
    },
  ],

  initialWishes: [
    {
      id: "w-1",
      name: "K.P.H. Suryonegoro & Keluarga",
      attendance: "Hadir" as const,
      message:
        "Nderek mangayubagya atas pernikahan Raden Damarwulan dan Dewi Anjasmara. Mugi tansah pinaringan rahayu, sakinah, mawaddah, wa rahmah dumugi akhir hayat.",
      timestamp: "2 jam yang lalu",
    },
    {
      id: "w-2",
      name: "dr. Sekar Arum Prameswari",
      attendance: "Hadir" as const,
      message:
        "MasyaAllah, indahnya perjalanan cinta kalian berdua. Semoga Allah senantiasa melimpahkan keberkahan, kelembutan hati, dan keturunan yang sholeh serta sholehah. Sampai jumpa di Pendopo Agung!",
      timestamp: "5 jam yang lalu",
    },
    {
      id: "w-3",
      name: "Bagas Kara & Nadia",
      attendance: "Hadir" as const,
      message:
        "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fi khair. Selamat menempuh hidup baru Mas Damar & Mbak Anjas, langgeng selalu seperti kisah abadi Nusantara.",
      timestamp: "1 hari yang lalu",
    },
    {
      id: "w-4",
      name: "R.M. Prawirodirjo (Jakarta)",
      attendance: "Tidak Hadir" as const,
      message:
        "Mohon maaf belum bisa hadir langsung ke Trowulan karena tugas di luar negeri. Doa terbaik kami panjatkan dari jauh, semoga acara berjalan khidmat dan penuh berkah.",
      timestamp: "2 hari yang lalu",
    },
  ],
};
