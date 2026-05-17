export interface Fort {
  id: string;
  name: string;
  district: string;
  era: string;
  history: string;
  architecture: string;
  googleMapsUrl: string;
  imagePrompt: string;
  imageUrl?: string;
}

export const fortsData: Fort[] = [
  {
    id: "chitradurga-fort",
    name: "Chitradurga Fort",
    district: "Chitradurga",
    era: "10th - 18th Century CE",
    history: "Known as Kallina Kote, this fort was expanded by the Nayakas of Chitradurga and Hyder Ali. It is legendary for the Seven Circles of defense and the story of Onake Obavva's bravery against invading forces.",
    architecture: "Massive granite stone walls, 7 concentric ramparts, 19 gateways, and 38 posterior entrances.",
    googleMapsUrl: "https://www.google.com/maps/search/Chitradurga+Fort",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Overview_of_Chitradurga_Fort.jpg/1200px-Overview_of_Chitradurga_Fort.jpg",
    imagePrompt: "Painterly historical concept art of Chitradurga fort, Karnataka, massive granite hills and seven concentric walls, sunset lighting, high detail"
  },
  {
    id: "bidar-fort",
    name: "Bidar Fort",
    district: "Bidar",
    era: "1427 CE",
    history: "Built by Ahmad Shah Wali Bahmani when he shifted his capital from Gulbarga. It served as the seat of the Bahmani Sultanate and later the Barid Shahi dynasty.",
    architecture: "Persian architectural influence, triple-moat defense system, and the stunning Rangin Mahal with colored tile work.",
    googleMapsUrl: "https://www.google.com/maps/search/Bidar+Fort",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Bidar_Fort_Triple_Moat.jpg/1200px-Bidar_Fort_Triple_Moat.jpg",
    imagePrompt: "Painterly historical concept art of Bidar fort, Karnataka, Persian style palaces and triple moats, sunset lighting, high detail"
  },
  {
    id: "bijapur-fort",
    name: "Bijapur Fort",
    district: "Vijayapura",
    era: "16th Century CE",
    history: "Constructed by the Adil Shahi dynasty, this fort was the heart of the Bijapur Sultanate. It has witnessed numerous sieges by the Mughals and Marathas.",
    architecture: "Massive citadel surrounded by a 50-foot wide moat, featuring 96 bastions and the famous Malik-e-Maidan cannon.",
    googleMapsUrl: "https://www.google.com/maps/search/Bijapur+Fort",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/16/Gol_Gumbaz_Bijapur.jpg",
    imagePrompt: "Painterly historical concept art of Bijapur fort, Karnataka, massive bastions and deep moats, sunset lighting, high detail"
  },
  {
    id: "badami-fort",
    name: "Badami Fort",
    district: "Bagalkot",
    era: "6th Century CE",
    history: "The strategic capital of the Early Chalukyas, perched atop a cliff overlooking the Agastya Lake. It was later occupied by Tipu Sultan who added several fortifications.",
    architecture: "Sandstone cliff fortifications, rock-cut cave temples, and circular watchtowers overlooking the town.",
    googleMapsUrl: "https://www.google.com/maps/search/Badami+Fort",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/03/Badami_fort_from_top.jpg",
    imagePrompt: "Painterly historical concept art of Badami fort, Karnataka, red sandstone cliffs and Agastya lake, sunset lighting, high detail"
  },
  {
    id: "bellary-fort",
    name: "Bellary Fort",
    district: "Ballari",
    era: "16th Century CE",
    history: "Originally built by Hanumappa Nayaka, the upper fort was later renovated by French engineers under the service of Hyder Ali. It sits atop the massive Ballari Gudda monolith.",
    architecture: "Split into Upper and Lower forts, featuring high granite walls and circular bastions.",
    googleMapsUrl: "https://www.google.com/maps/search/Bellary+Fort",
    imagePrompt: "Painterly historical concept art of Bellary fort, Karnataka, high granite monolith hill, sunset lighting, high detail"
  },
  {
    id: "savandurga-fort",
    name: "Savandurga Fort",
    district: "Ramanagara",
    era: "16th Century CE",
    history: "Built by Kempe Gowda and later occupied by the Mysore Kingdom, it is situated on one of the largest monoliths in Asia. It was used as a secondary capital due to its impregnable height.",
    architecture: "Granite hill fortifications with multiple layers of stone walls winding up the steep monolith.",
    googleMapsUrl: "https://www.google.com/maps/search/Savandurga+Fort",
    imagePrompt: "Painterly historical concept art of Savandurga fort, Karnataka, massive granite monolith peak, sunset lighting, high detail"
  },
  {
    id: "madhugiri-fort",
    name: "Madhugiri Fort",
    district: "Tumakuru",
    era: "17th Century CE",
    history: "Commissioned by the local chieftain Raja Hera Gowda, it is the second largest monolith in Asia. The fort changed hands between the Marathas, Hyder Ali, and the British.",
    architecture: "Steep stone slope fortifications, circular granaries, and multiple gateways along the ascent.",
    googleMapsUrl: "https://www.google.com/maps/search/Madhugiri+Fort",
    imagePrompt: "Painterly historical concept art of Madhugiri fort, Karnataka, steep granite slopes and stone granaries, sunset lighting, high detail"
  },
  {
    id: "kittur-fort",
    name: "Kittur Fort",
    district: "Belagavi",
    era: "1650 - 1681 CE",
    history: "Famous as the site of Rani Chennamma’s rebellion against the British East India Company in 1824. It was the administrative seat of the Kittur Desai family.",
    architecture: "Built using black basalt stone, featuring a palace-fort design with intricate wooden carvings in the inner chambers.",
    googleMapsUrl: "https://www.google.com/maps/search/Kittur+Fort",
    imagePrompt: "Painterly historical concept art of Kittur fort, Karnataka, basalt stone ramparts and ruined palace, sunset lighting, high detail"
  },
  {
    id: "srirangapatna-fort",
    name: "Srirangapatna Fort",
    district: "Mandya",
    era: "9th - 18th Century CE",
    history: "The island fortress capital of Tipu Sultan and Hyder Ali. It was the site of the decisive Fourth Anglo-Mysore War where Tipu Sultan was killed in 1799.",
    architecture: "Indo-Islamic style, surrounded by the Kaveri river, featuring double-walled defenses and the dungeon where British officers were held.",
    googleMapsUrl: "https://www.google.com/maps/search/Srirangapatna+Fort",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Srirangapatna_Fort_Kaveri.JPG/1200px-Srirangapatna_Fort_Kaveri.JPG",
    imagePrompt: "Painterly historical concept art of Srirangapatna fort, Karnataka, river-side island fortifications, sunset lighting, high detail"
  },
  {
    id: "mirjan-fort",
    name: "Mirjan Fort",
    district: "Uttara Kannada",
    era: "16th Century CE",
    history: "Ruled by Queen Chennabhairadevi, the 'Pepper Queen' of Gersoppa, for over 50 years. It served as a vital hub for the international spice trade.",
    architecture: "Constructed from laterite stones, it features high walls, circular bastions, and a complex system of secret tunnels and wells.",
    googleMapsUrl: "https://www.google.com/maps/search/Mirjan+Fort",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Mirjan_Fort_View.jpg",
    imagePrompt: "Painterly historical concept art of Mirjan fort, Karnataka, green mossy laterite walls, sunset lighting, high detail"
  },
  {
    id: "gulbarga-fort",
    name: "Gulbarga Fort",
    district: "Kalaburagi",
    era: "14th Century CE",
    history: "Built by Al-ud-din Hasan Bahman Shah, the founder of the Bahmani Dynasty. It was the first capital of the Bahmani Sultanate before it moved to Bidar.",
    architecture: "Double-walled fortification with a wide moat and the unique Jama Masjid which lacks an open courtyard.",
    googleMapsUrl: "https://www.google.com/maps/search/Gulbarga+Fort",
    imagePrompt: "Painterly historical concept art of Gulbarga fort, Karnataka, ancient domes and double walls, sunset lighting, high detail"
  },
  {
    id: "kavaledurga-fort",
    name: "Kavaledurga Fort",
    district: "Shimoga",
    era: "9th - 18th Century CE",
    history: "Originally built by the Belagutti kings, it became a major stronghold for the Keladi Nayakas. It is hidden within the dense forests of the Western Ghats.",
    architecture: "Seven-layered granite walls, hilltop temples, and intricate stone-cut water tanks.",
    googleMapsUrl: "https://www.google.com/maps/search/Kavaledurga+Fort",
    imagePrompt: "Painterly historical concept art of Kavaledurga fort, Karnataka, misty Western Ghats forests and granite walls, sunset lighting, high detail"
  },
  {
    id: "jamalabad-fort",
    name: "Jamalabad Fort",
    district: "Dakshina Kannada",
    era: "1794 CE",
    history: "Built by Tipu Sultan on the ruins of an older fort, he named it after his mother, Jamalbee. It was captured by the British in 1799 after a long siege.",
    architecture: "A hilltop fort built on a massive granite rock, accessible only via a narrow path with over 1000 steps.",
    googleMapsUrl: "https://www.google.com/maps/search/Jamalabad+Fort",
    imagePrompt: "Painterly historical concept art of Jamalabad fort, Karnataka, towering sheer rock peak, sunset lighting, high detail"
  },
  {
    id: "raichur-fort",
    name: "Raichur Fort",
    district: "Raichur",
    era: "1294 CE",
    history: "Originally built by the Kakatiyas, the fort was a bone of contention between the Vijayanagara Empire and the Bahmani/Adil Shahi Sultanates.",
    architecture: "Massive granite blocks fitted without mortar, featuring unique Persian and Kannada inscriptions on the walls.",
    googleMapsUrl: "https://www.google.com/maps/search/Raichur+Fort",
    imagePrompt: "Painterly historical concept art of Raichur fort, Karnataka, massive granite slab walls, sunset lighting, high detail"
  },
  {
    id: "manjarabad-fort",
    name: "Manjarabad Fort",
    district: "Hassan",
    era: "1792 CE",
    history: "Built by Tipu Sultan to overlook the approach from the coast. It is famous for its unique star shape and is situated at an elevation that provides views of the Arabian Sea.",
    architecture: "Unique eight-pointed star-shaped layout, designed using French military architecture with a central cross-shaped well.",
    googleMapsUrl: "https://www.google.com/maps/search/Manjarabad+Fort",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/77/Manjarabad_Fort_Aerial_View.jpg",
    imagePrompt: "Painterly historical concept art of Manjarabad fort, Karnataka, star-shaped aerial layout, sunset lighting, high detail"
  }
];
