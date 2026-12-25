// All site text lives here so it can be edited without touching the layout.
window.SITE = {
  name: "Thai Kannada Balaga",
  nameKannada: "ಥಾಯ್ ಕನ್ನಡ ಬಳಗ",
  facebook: "https://www.facebook.com/thaikannadabalaga/",
  instagram: "https://www.instagram.com/thaikannadabalagaofficial/",

  hero: {
    welcome: "ನಮಸ್ಕಾರ · Welcome to",
    title: "Thai Kannada Balaga",
    text: "The Kannada community of Bangkok, celebrating our culture, our festivals and our faith together.",
    film: "assets/pooja-highlights.mp4",
    filmPoster: "assets/pooja-highlights-poster.jpg",
    thanks: "assets/thank-you.mp4",
    thanksPoster: "assets/thank-you-poster.jpg",
  },

  unity: {
    title: "From Karnataka to Thailand",
    kannada: "ಎರಡು ನೆಲ, ಒಂದೇ ಮನಸ್ಸು · ಸಿರಿಗನ್ನಡಂ ಗೆಲ್ಗೆ",
    distance: "About 2,500 km apart,",
    family: "one Kannada family since 2003",
  },

  about: {
    title: "A home away from home for Kannadigas in Thailand",
    text: [
      "Thai Kannada Balaga began in 2003, when a few families invited Kannada speakers in Bangkok to a Deepavali get-together and around eighty people came. The association was formed soon after, with Ravi Mysore Balasubramanyam as its first President.",
      "Today we are more than 300 members strong. We preserve and share Kannada art, culture and language, pass them on to the next generation, and build a community where every member feels they belong. A new committee is elected every two years.",
    ],
    stats: [
      { value: "2003", label: "Founded" },
      { value: "300+", label: "Members" },
      { value: "20+", label: "Years together" },
    ],
    festivals: [
      { name: "Deepavali", kannada: "ದೀಪಾವಳಿ", text: "The festival of lights, where it all began.", photo: "assets/photos/deepavali.webp", alt: "Two dancers on stage at our Deepavali and Rajyotsava celebration, 2026" },
      { name: "Ugadi", kannada: "ಯುಗಾದಿ", text: "The Kannada new year, with music and dance.", photo: "assets/photos/ugadi.webp", alt: "Dancers in Thai classical costume performing at Ugadi 2026" },
      { name: "Kannada Rajyotsava", kannada: "ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ", text: "Celebrating Karnataka and our language.", photo: "assets/photos/rajyotsava.webp", alt: "A band playing on stage at our Deepavali and Rajyotsava celebration, 2026" },
    ],
  },

  // The strip of photos on the home page.
  moments: {
    title: "Moments from the seva",
    photos: [
      { src: "assets/photos/seva-rangoli.webp", full: "assets/photos/full/seva-rangoli.webp", caption: "The rangoli of the goddess, ringed with lamps" },
      { src: "assets/photos/seva-flowers.webp", full: "assets/photos/full/seva-flowers.webp", caption: "Flowers and garlands for the deity" },
      { src: "assets/photos/seva-ganesha.webp", full: "assets/photos/full/seva-ganesha.webp", caption: "Ganesha rangoli with oil lamps" },
      { src: "assets/photos/seva-offering.webp", full: "assets/photos/full/seva-offering.webp", caption: "Priests offering the homa" },
      { src: "assets/photos/seva-hall.webp", full: "assets/photos/full/seva-hall.webp", caption: "The hall, full for the seva" },
      { src: "assets/photos/seva-rites.webp", full: "assets/photos/full/seva-rites.webp", caption: "A priest performing the rites" },
      { src: "assets/photos/seva-together.webp", full: "assets/photos/full/seva-together.webp", caption: "Members and guests together after the seva" },
    ],
  },

  film: {
    eyebrow: "Watch",
    title: "Pooja highlights",
    text: "The Ayyappa Swamy & Bhagavati Seva in under five minutes, with our thanks to every sponsor, devotee and volunteer who made it possible.",
    thanksTitle: "Thank you to our sponsors",
    thanksText: "Our heartfelt thanks to every sponsor, devotee and volunteer who made the Ayyappa Swamy & Bhagavati Seva in Bangkok possible.",
  },

  past: [
    {
      when: "Annual",
      name: "Ugadi celebrations",
      photo: "assets/photos/ugadi.webp", alt: "Dancers in Thai classical costume performing at Ugadi 2026",
      text: "Ugadi with Bharatanatyam and Kathak performances, with guests from the Swami Vivekananda Cultural Centre.",
    },
    {
      when: "Annual",
      name: "Kannada Rajyotsava & Deepavali",
      photo: "assets/photos/deepavali.webp", alt: "Two dancers on stage at our Deepavali and Rajyotsava celebration, 2026",
      text: "Our yearly celebrations of Karnataka and the festival of lights, often with artists invited from Karnataka.",
    },
  ],

  // The recent event. Its full write-up lives on its own page (see `page`).
  event: {
    page: "ayyappa-bhagavati-seva-2026.html",
    eyebrow: "Thailand 2026",
    title: "Ayyappa Swamy & Bhagavati Seva",
    date: "Sunday, 29 November 2026",
    venue: "Vishnu Mandir, Bangkok",
    address: "Vishnu Mandir (Wat Vishnu), Charoen Rat Road, Sathon, Bangkok 10120",
    mapQuery: "Wat Vishnu Mandir, Charoen Rat Road, Sathon, Bangkok",
    // Used for the countdown and to move the event into "Past events" afterwards.
    iso: "2026-11-29T05:30:00+07:00",
    presentedBy: "Thai Kannada Balaga in association with Telugu Association Thailand",
    text: [
      "For the very first time, Thai Kannada Balaga, together with Telugu Association Thailand, brings a full day of Ganapathy Homa, Mrityunjaya Homa (Havan), Ayyappa Abhisheka, bhajans and the Durga Deepa Seva (Bhagavati Seva) to Bangkok.",
      "We pray to Bhagavathi Amma and Lord Ayyappa to shower their divine grace, health and prosperity upon all the people of Bangkok and across Thailand.",
    ],
    note: "For the evening pooja, please arrive by 4:00 to 4:30 PM for a smooth start.",
  },

  schedule: [
    { time: "5:30 – 6:30 AM", item: "Ganapathy Homa" },
    { time: "8:00 – 9:30 AM", item: "Mrityunjaya Homa (Havan)" },
    { time: "9:30 AM", item: "Breakfast" },
    { time: "10:30 AM – 12:30 PM", item: "Ayyappa Abhisheka & Neelanjanam Seva" },
    { time: "12:45 – 1:00 PM", item: "Aarti" },
    { time: "1:00 PM", item: "Temple Bhog (Lunch)" },
    { time: "4:00 – 6:00 PM", item: "Cultural Programme" },
    { time: "6:15 – 8:00 PM", item: "Durga Deepa Seva (Bhagavati Seva)", highlight: true },
    { time: "8:00 PM onwards", item: "Prasad (Annadana)" },
  ],

  cultural: {
    morning: {
      title: "A Divine Musical Offering",
      time: "10:30 AM – 12:30 PM",
      text:
        "A devotional bhajan recital by Neelkanta Bhajana Mandali featuring Mr. Vasant Swamy & Ms. Yashmitha Vasanth, joined by Mr. Krishnan Parmeshwaran of the Ayyappa Bhajan Group, and supported by special young talent Master Anish Sagar.",
    },
    evening: [
      { time: "4:15 – 4:30 PM", item: "Kathak recital on “Bhairavi Devi”", by: "ICCR" },
      { time: "4:30 – 4:45 PM", item: "Bharatanatyam recital on “Mahishasura Mardini”", by: "Mr. Peerasil Noibaht & Group" },
      { time: "4:45 – 5:00 PM", item: "Musical offering of bhajans", by: "Jivanmuktas" },
      { time: "5:00 – 5:15 PM", item: "Bharatanatyam recital on “Sri Jagadeeshwari” (Ragam Ahir Bhairav)", by: "Soundarya Natya Kalalaya Foundation, Bangkok" },
      { time: "5:15 – 5:30 PM", item: "Hindustani vocal recital", by: "Ms. Sagarika & Group" },
      { time: "5:30 – 5:45 PM", item: "Chanting of Bhagavad Gita chapters 15 & 16", by: "Geeta Pariwar Thailand" },
    ],
  },

  sevas: [
    {
      name: "Ganapathy Homa Seva",
      amount: "THB 5,001",
      time: "5:30 – 6:30 AM",
      about:
        "A sacred fire ritual to Lord Ganesha, the remover of obstacles, invoked at the start of every auspicious undertaking.",
      join: "Take part with prayers and sankalpa for your family, children, education, career and new endeavours.",
    },
    {
      name: "Mrityunjaya Homa (Havan) Seva",
      amount: "THB 3,001",
      time: "8:00 – 9:30 AM",
      about:
        "The Maha Mrityunjaya Homa is a traditional Vedic fire offering to Lord Shiva in His Mrityunjaya form, the one who conquers death and grants strength and protection.",
      significance:
        "The sacred mantra and offerings are prayers for health, healing, courage, peace of mind and well-being, seeking Lord Shiva's grace through life's challenges and for the welfare of loved ones.",
      join: "Offer sankalpa and prayers for yourself, your family and elders, for good health, strength and peace.",
    },
    {
      name: "Ayyappa Swamy Abhisheka Seva",
      amount: "THB 2,001",
      time: "10:30 AM – 12:30 PM",
      about:
        "The deity is ceremonially bathed with devotional offerings, performed with reverence and gratitude to Lord Dharma Sastha.",
      join: "Join the abhisheka and bhajans, and seek blessings for discipline, courage, harmony and well-being.",
    },
    {
      name: "Neelanjanam Seva",
      time: "10:30 AM – 12:30 PM",
      about:
        "The traditional offering of a sesame-oil lamp to Lord Ayyappa, performed together with the Abhisheka.",
      join: "Light the lamp with your prayers, seeking Sri Ayyappa Swamy's protection from obstacles and hardship.",
    },
    {
      name: "Durga Deepa Seva (Bhagavati Seva)",
      amount: "THB 3,001",
      time: "6:15 – 8:00 PM",
      about:
        "Traditional worship of Goddess Bhagavati and Durga, the divine mother of strength, compassion and protection.",
      join: "Offer sankalpa and prayers for yourself, your family and your elders, for health, strength and peace.",
      highlight: true,
    },
  ],

  // Sponsorship sevas from the event (contribution on request).
  sponsorSevas: [
    { name: "Ganapathy Homa Prasada Seva", time: "Morning" },
    { name: "Mrityunjaya Homa (Havan) Prasada Seva", time: "Morning" },
    { name: "Breakfast Seva", time: "9:30 AM" },
    { name: "Ayyappa Swamy Prasada Seva", time: "Midday" },
    { name: "Lunch Seva (Temple Bhog)", time: "1:00 PM" },
    { name: "Bhagavati Seva Prasada", time: "Evening" },
    { name: "Annadanam Seva", time: "8:00 PM onwards" },
    { name: "Flower Seva", time: "All day" },
    { name: "Ghee Seva", time: "All day" },
    { name: "Jaggery Seva", time: "All day" },
    { name: "Honey Seva", time: "All day" },
    { name: "Ayyappa Vigraham Seva", time: "All day" },
    { name: "Priest Vastram Seva", time: "All day" },
    { name: "Videography Seva", time: "All day" },
  ],

  contribute: {
    title: "Seva contribution",
    text: "Register for your seva, then transfer the contribution to the account below. Contributions towards the pooja and Annadana arrangements are also welcome.",
    bank: "Kasikorn Bank",
    accountName: "Priyadarshini Shamanth",
    accountNo: "741-2-45453-1",
    nameCheck: "Before you transfer, please double-check that your banking app shows the account name Priyadarshini Shamanth.",
    // Add the registration form link here when available.
    registerUrl: "",
    // Put the original QR image files in assets/ and their paths here, e.g. "assets/pay-qr.png".
    payQr: "",
    registerQr: "",
  },

  googleGroup: "https://groups.google.com/g/thaikannadabalaga",

  contacts: [
    { name: "Priyadarshini", role: "Secretary", phone: "087 716 7976", tel: "+66877167976" },
    { name: "Kiran Prabhu", role: "Culture Committee", phone: "065 924 6670", tel: "+66659246670" },
    { name: "Chandana Gangaraju", role: "Culture Committee", phone: "080 645 3491", tel: "+66806453491", whatsapp: "+919886678122" },
  ],

  committee: {
    title: "Our committee",
    text: "The current Thai Kannada Balaga committee, elected by our members.",
    officers: [
      { role: "President", name: "Muthu" },
      { role: "Secretary", name: "Priyadarshini Shamanth" },
      { role: "Treasurer", name: "Sandeep Shanbhag" },
    ],
    culture: {
      title: "Culture Committee",
      members: ["Chandana Gangaraju", "Kiran Prabhu", "Michael", "Margaret"],
    },
  },

  sponsors: [
    { seva: "Title Sponsors", names: ["Dasaprakash", "Vrindavan"], featured: true },
    {
      seva: "Bhagavati Seva Prasada",
      names: ["Krishnan Family", "Mr. Guru & Mrs. Kiran", "Mr. Shamanth & Mrs. Priyadarshini", "Nitin Family"],
    },
    {
      seva: "Annadanam Seva",
      names: [
        "Michael Family", "Mr. Dilip & Mrs. Annapoorneshwari", "Jayachandran Family", "Nitin Family", "Kiran Family",
        "Shivaprasad Family", "Rashmi Ambarkhana Family", "Vinay Rai Family", "Dinesh Reddy Mullangi Family",
        "Janaki Balaji Family", "Mr. Ajay & Mrs. Vani Sharma", "Rajeev Mehta Family", "Ramesh M Family",
        "B.V.L. Narasimha Rao Family", "Pushpa Iyer Family", "Raveendra Amin Family", "Pratheep Kamath Family",
        "Abhilash Murugan Family", "Mr. Shamanth & Mrs. Priya", "Mr. Rajath & Mrs. Ranjeetha",
        "Durga Chandramouli Family", "Balasubramanian Family", "Mr. Mohan Das & Mrs. Sashi", "Ramya Suresh Family",
        "Ganesh Mutyala Family", "Deepak Shetty Family", "Tushar Rajyaguru Family", "Prakash SSV Family",
        "Rajesh Dewan Family", "Durairaj Ramasamy Family", "Suchitra Family", "Suman Karkera Family",
        "Dr. Ajit G. Menon Family", "Parul Mathur Family", "Devendra Pratap Family", "Bhavesh Mansinghani Family",
        "Anusha Family", "Nikunj Family",
      ],
    },
    { seva: "Ghee Seva", names: ["Yashodhara Poojari Family, Vrindavan"] },
    { seva: "Jaggery Seva", names: ["Rachana Hegde Family"] },
    { seva: "Honey Seva", names: ["Kirti Swamy Family, Chalkere, Karnataka"] },
    {
      seva: "Flower Seva",
      names: [
        "Jayashree Family", "Kavitha Ramesh Family", "Rachana Hegde Family", "Mr. Vijeth & Mrs. Nayana",
        "Mahesh & Family, Satsang", "Guruprasad Bhat Family, Bangalore", "Mr. Arun & Mrs. Chandana",
        "Charu Dua Family", "Harsha Family", "Mr. Shamanth & Mrs. Priya",
      ],
    },
    { seva: "Breakfast Seva", names: ["Patil Family, SV City"] },
    {
      seva: "Lunch Seva",
      names: [
        "Mr. Vijeth & Mrs. Nayana", "Mr. Subbu & Mrs. Ambika", "Mr. Arun & Mrs. Chandana",
        "Yashodhara Poojari Family", "Mr. Satish & Mrs. Suprabha Shetty", "Mr. Shamanth & Mrs. Priya",
      ],
    },
    { seva: "Mrityunjaya Homa Prasada Seva", names: ["Mr. Krishnan & Mrs. Kalpana", "Vidya Ranga's friend, Chennai"] },
    { seva: "Ayyappa Swamy Prasada Seva", names: ["Mr. Prathap & Mrs. Hema, Liberty Park", "Nitin Family"] },
    {
      seva: "Ayyappa Vigraham Seva",
      names: [
        "Vidhya Ranganadhan Family, Chennai", "Mr. Muthu & Mrs. Shobha Ingalagi",
        "Pratap Swamy Family", "Mr. Shamanth & Mrs. Priya",
      ],
    },
    { seva: "Priest Vastram Seva", names: ["Mr. Nithin & Mrs. Deeksha Prabhu"] },
    { seva: "Videography Seva", names: ["Sunil Kothari Family"] },
  ],

  gratitude: [
    {
      title: "Anand Swami & Team",
      text: "For flying all the way to Bangkok to guide us and bless our community.",
      people: ["Jayan", "Vishnu", "Vamadevan", "Jagadish", "Akhil (Mandala Art)"],
    },
    {
      title: "Vasanth Swamy, Keerthi Swamy & Family",
      text: "Our special guests from India, who stood beside us from the very first idea, at their own expense.",
    },
    {
      title: "Vishnu Chethan & the Logistics Team",
      text: "For bringing over seventy percent of our puja items from India, every suitcase packed with care under the guidance of Anand Swami.",
    },
    {
      title: "The Live Stream Team",
      text: "For arranging the live stream so that devotees near and far could be part of the seva.",
      people: ["Nagaraj Prasad", "Krishnan Sir", "Shrivatsa"],
    },
    {
      title: "Ayyappa Swamy & Devi Art and Workshop",
      text: "For the beautiful Ayyappa Swamy and Devi artwork, and for the art workshop.",
      people: ["Nutan", "Naveen"],
    },
    {
      title: "The Ambassador Art Piece",
      text: "For creating the ambassador art piece.",
      people: ["Prisha"],
    },
    {
      title: "The Pooja Items Team",
      text: "For endless running around to source local goods, so that every pooja was fully prepared.",
    },
    {
      title: "All Our Cultural Performers",
      text: "For the music, dance and devotion that filled the afternoon.",
    },
    {
      title: "Telugu Association Thailand",
      text: "For their support and for presenting this seva together with us.",
    },
    {
      title: "Decor",
      text: "For decorating the venue so beautifully.",
      people: ["Shwetha Harika"],
    },
    {
      title: "Our Younger Volunteers",
      text: "For their energy, their help, and for carrying our culture forward.",
    },
    {
      title: "Facilitation Volunteers",
      people: ["Sandeep Shanbag", "Shivprasad Poojary", "Michael Vegas", "Dilip Gowda"],
    },
    {
      title: "All Our Volunteers",
      text: "For their selfless work, before, during and after the seva. Thank you.",
    },
  ],
};
