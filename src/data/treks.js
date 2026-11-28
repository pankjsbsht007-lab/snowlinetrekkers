// Centralized trek data source.
// Authoritative content: supplied trek-information file + the supplied
// day-wise itinerary document from Snowline Trekkers.
// Do NOT invent prices, distances, or itineraries that are not supplied here.
//
// PRICE NOTE: the itinerary document lists real, differing costs per trek
// (e.g. Kuari Pass ~Rs 10,500, Panpatia Rs 45,000, Bagini Rs 18,500,
// Satopanth Rs 18,500). Per explicit instruction, every trek below uses a
// flat placeholder of Rs 9,999 "for now" instead of those real figures —
// swap in the real per-trek costs whenever you're ready to publish them.
//
// DURATION NOTE: the new itinerary document runs longer than the original
// duration on file for 5 treks (Kuari Pass, Pangarchulla Peak, Panpatia,
// Bagini Glacier, Satopanth). Durations below were updated to match the
// actual day-count in the supplied itinerary so the stats and the
// itinerary section don't contradict each other — flagged per-trek below.


// for adding gallery section for a specific trek , import the image here and put it inside the gallery array object of each trek which is empty by default

import baginiImg from "../assets/treks/bagini-glacier-trek.webp";
import baliPassImg from "../assets/treks/bali-pass-trek.webp";
import bhyundarkhalImg from "../assets/treks/bhyundarkhal-trek.webp";
import brahmatalImg from "../assets/treks/brahmatal-trek.webp";
import gomukhImg from "../assets/treks/gomukh-tapovan-trek.webp";
import kagbhusandiImg from "../assets/treks/kaghbhusandi-lake-trek.webp";
import kedarTalImg from "../assets/treks/kedar-tal-lake-trek.webp";
import kuariPassImg from "../assets/treks/kuari-pass.webp";
import pangarchullaImg from "../assets/treks/pangarchulla-peak-trek.webp";
import panpatiaImg from "../assets/treks/panpatia-trek.webp";
import rupkundImg from "../assets/treks/rupkund-trek.webp";
import satopanthImg from "../assets/treks/satopanth-trek.webp";
import vofHemkundImg from "../assets/treks/valley-of-flowers-trek.webp";
import guptkhalImg from "../assets/treks/gupt-khal-trek.webp";
import auliImg from "../assets/gallery/22.webp";

// garur peak
import garurPeakImg from "../assets/garur-peak/IMG_0389.webp";
import garurImg2 from "../assets/garur-peak/IMG_0400.webp";
import garurImg3 from "../assets/garur-peak/IMG_0401.webp";
import garurImg4 from "../assets/garur-peak/IMG_0404.webp";
import garurImg5 from "../assets/garur-peak/IMG_0405.webp";
import garurImg6 from "../assets/garur-peak/2.webp";
import garurImg7 from "../assets/garur-peak/3.webp";

// Shown once on every trek page — the itinerary document's own notes,
// which explicitly apply "across all operator-provided treks."
export const TREK_NOTES = [
  "Every trekker/client must carry a valid Aadhar Card (ID proof).",
   "Foreign nationals must carry a valid passport.",
  "Every trekker/client must submit a Medical Fitness Certificate.",
  "Personal expenses are not included in the trek package.",
];

const GENERIC_ITINERARY_NOTE =
  "This is a generic itinerary structured to match the trek's duration. Exact campsites, route sequence, transport, and daily distances may vary depending on season, permissions, trail conditions, and operational schedule.";
  
  export const treks = [
  {
    slug: "brahmatal-trek",
    name: "Brahmatal Trek",
    image: brahmatalImg,
     gallery: [],
     altitude: "3600 m",
     difficulty: "Moderate",
     location: "Lohajung, Uttarakhand, INDIA",
     duration: "5 Days / 4 Nights",
     startEnd: "Rishikesh to Rishikesh",
     price: "8,000",
     shortDescription:
     "Camping under the stars all the way up to the snowline.",
     description:
     "This trek, which takes you from Rishikesh to Rishikesh, is perfect for trekkers looking to experience the thrill of mountaineering while camping under the stars, all the way up to the snowline.",
     itineraryNote: GENERIC_ITINERARY_NOTE,
     itinerary: [
       { day: 1, title: "Drive to Lohajung", detail: "Drive to Lohajung, the base village. Overnight stay." },
       { day: 2, title: "Lohajung to Brahmatal", detail: "Trek through forest trails via Bekaltal, ascending towards Brahmatal. Overnight at campsite." },
       { day: 3, title: "Brahmatal Top to Jatropani", detail: "Early trek to Brahmatal Top for views of the surrounding Himalayan ranges, then descend. Overnight stay." },
       { day: 4, title: "Jatropani to Lohajung", detail: "Descend through the forest trail back to Lohajung. Overnight rest." },
       { day: 5, title: "Departure", detail: "Drive back to Dehradun; the trek concludes on arrival." },
      ],
    },
    {
      slug: "kuari-pass-winter-trek",
      name: "Kuari Pass Winter Trek",
      gallery: [],
      image: kuariPassImg,
      altitude: "3800 m",
      difficulty: "Moderate",
      location: "Joshimath, Chamoli, Uttarakhand, INDIA",
      duration: "6 Days / 5 Nights", // updated to match supplied itinerary (was 4D/3N)
      startEnd: "Rishikesh to Rishikesh",
      badge: "Most Popular Trek",
      price: "7999",
      shortDescription:
      "A blend of camping and mountaineering ideal for trekkers seeking to reach the snowline.",
      description:
      "This exciting trek from Joshimath to Joshimath offers a perfect blend of camping and mountaineering experiences, making it ideal for trekkers seeking to reach the snowline.",
      itinerary: [
        { day: 1, title: "Rishikesh to Joshimath", detail: "Depart Rishikesh for Joshimath (~250 km) by private vehicle. Check in and overnight stay at a hotel in Joshimath." },
        { day: 2, title: "Joshimath to Guling Camp", detail: "Trek begins via Tugasi village to Guling camp, reaching an altitude of 2,800 m. Overnight camp." },
        { day: 3, title: "Guling Camp to Khulara Camp", detail: "Continue roughly 3 km to Khulara camp at 3,300 m. Overnight camp." },
        { day: 4, title: "Kuari Pass Summit", detail: "Trek to the Kuari Pass summit (3,800 m) and back to Khulara camp, covering about 6 km round trip." },
        { day: 5, title: "Return to Joshimath", detail: "Descend via Tugasi village back to Joshimath for an overnight hotel stay." },
        { day: 6, title: "Departure to Rishikesh", detail: "Depart Joshimath for Rishikesh, marking the end of the trek." },
      ],
    },
    {
      slug: "satopanth-trek",
      name: "Satopanth Trek",
      image: satopanthImg,
      gallery: [],
      altitude: "4600 m",
      difficulty: "Moderate",
      location: "Mana, Uttarakhand, INDIA",
      duration: "7 Days / 6 Nights", // updated to match supplied itinerary (was 6D/5N)
      startEnd: " Rishikesh to Rishikesh (via Badrinath)",
      price: "15,500",
      shortDescription:
      "An unforgettable adventure through stunning landscapes above the snowline.",
      description:
      "A thrilling trek that promises an unforgettable adventure for all trekkers. Starting and ending in Joshimath, this journey takes you through stunning landscapes and allows for spectacular camping experiences, all while navigating beautiful terrain above the snowline — perfect for those passionate about mountaineering.",
      itinerary: [
        { day: 1, title: "Haridwar to Badrinath", detail: "Group departs Haridwar for Badrinath (~350 km) by private vehicle. Overnight stay at a hotel in Badrinath." },
        { day: 2, title: "Badrinath to Lakshmi Ban", detail: "Trek begins towards Lakshmi Ban (3,700 m) — birch trees along the way give way to open terrain, with a waterfall visible near the origin of the Alaknanda River. Overnight stay." },
        { day: 3, title: "Lakshmi Ban to Chakratirth", detail: "Continue to Chakratirth (4,100 m), surrounded by peaks including Chaukhamba, Swargarohini, and Neelkantha. Overnight stay." },
        { day: 4, title: "Satopanth Lake", detail: "Trek to Satopanth Lake (4,400 m) — in local mythology, said to be where the Hindu Trinity meditated at its three corners. Return to camp at Chakratirth." },
        { day: 5, title: "Chakratirth to Chamtoli", detail: "Trek back to Chamtoli camp for an overnight stay." },
        { day: 6, title: "Chamtoli to Badrinath", detail: "Descend to Badrinath for an overnight hotel stay." },
        { day: 7, title: "Departure to Haridwar", detail: "Depart Badrinath for Haridwar, marking the end of the trek." },
      ],
    },
    {
      slug: "kedar-tal-trek",
      name: "Kedar Tal Trek",
      gallery: [],
      image: kedarTalImg,
      altitude: "4200 m",
    difficulty: "Moderate",
    location: "Gangotri, Uttarakhand, INDIA",
    duration: "5 Days / 4 Nights",
    startEnd: "Uttarkashi to Uttarkashi",
    price: "9,999",
    shortDescription:
    "Breathtaking views above the snowline for camping and mountaineering enthusiasts.",
    description:
    "This adventure trek takes you from Uttarkashi to Uttarkashi, offering an exhilarating experience for trekkers. You'll encounter breathtaking views above the snowline, perfect for those passionate about camping and mountaineering.",
    itineraryNote: GENERIC_ITINERARY_NOTE,
    itinerary: [
      { day: 1, title: "Gangotri to Bhoj Kharak", detail: "Drive towards Gangotri, then begin the trek through forested terrain to Bhoj Kharak. Overnight at campsite." },
      { day: 2, title: "Bhoj Kharak to Kedar Kharak", detail: "Trail gradually gains altitude through forest and open mountain sections. Overnight at campsite." },
      { day: 3, title: "Kedar Tal", detail: "Early trek to Kedar Tal, a high-altitude glacial lake surrounded by dramatic Himalayan peaks, then return to Kedar Kharak for the night." },
      { day: 4, title: "Kedar Kharak to Gangotri", detail: "Descend through the forest trail back to Gangotri for an overnight stay." },
      { day: 5, title: "Departure", detail: "Drive back to Dehradun/Haridwar, marking the end of the trek." },
    ],
  },
  {
    slug: "bagini-glacier-trek",
    name: "Bagini Glacier Trek",
    gallery: [],
    image: baginiImg,
    altitude: "4700 m",
    difficulty: "Moderate",
    location: "Joshimath, Chamoli, Uttarakhand, INDIA",
    duration: "8 Days / 7 Nights", // updated to match supplied itinerary (was 6D/5N)
    startEnd: "Rishikesh to Rishikesh",
    price: "15,500",
    shortDescription:
    "Mountaineering thrills and camping above the snowline with fellow trekkers.",
    description:
    "Join fellow trekkers on this exhilarating adventure from Joshimath to Joshimath, where you'll experience the thrill of mountaineering and the beauty of camping above the snowline.",
    itinerary: [
      { day: 1, title: "Reaching Joshimath", detail: "Travel to Joshimath (~300 km). Check in and overnight stay at a hotel." },
      { day: 2, title: "Joshimath to Dronagiri Village", detail: "Trek to Dronagiri village via Ruenig village. Overnight stay." },
      { day: 3, title: "Dronagiri Village to Longa Toli", detail: "Continue from Dronagiri (3,800 m) to Longa Toli. Overnight camp." },
      { day: 4, title: "Longa Toli to Garur Base Camp", detail: "Trek from Longa Toli (4,200 m) to Garur base camp. Overnight camp." },
      { day: 5, title: "Bagini Glacier (Rishi Kund) Summit", detail: "From Garur base camp (4,400 m), trek to the Rishi Kund summit at Bagini Glacier and return to the same camp." },
      { day: 6, title: "Garur Base Camp to Dronagiri Village", detail: "Descend back to Dronagiri village." },
      { day: 7, title: "Dronagiri Village to Joshimath", detail: "Return to Joshimath for an overnight hotel stay." },
      { day: 8, title: "Departure to Rishikesh", detail: "Depart Joshimath for Rishikesh, marking the end of the trek." },
    ],
  },
  {
    slug: "gomukh-tapovan-trek",
    name: "Gomukh Tapovan Trek",
    tagline: "Origin of River Ganges",
    image: gomukhImg,
    gallery: [],
    altitude: "4400 m",
    difficulty: "Moderate",
    location: "Gangotri, Uttarakhand, INDIA",
    duration: "6 Days / 5 Nights",
    startEnd: "Rishikesh to Rishikesh",
    price: "17,000",
    shortDescription:
    "Push your limits to the snowline surrounded by breathtaking Himalayan views.",
    description:
    "Experience the thrill of camping amidst stunning landscapes on this exhilarating trekking journey from Uttarkashi to Uttarkashi. This trek offers aspiring mountaineers and trekkers the chance to push their limits and reach the snowline, surrounded by breathtaking views.",
    itineraryNote: GENERIC_ITINERARY_NOTE,
    itinerary: [
      { day: 1, title: "Drive to Gangotri", detail: "Scenic Himalayan drive to Gangotri. Overnight rest." },
      { day: 2, title: "Gangotri to Bhojbasa", detail: "Trek along the Bhagirathi valley to Bhojbasa. Overnight at campsite." },
      { day: 3, title: "Gomukh & Tapovan", detail: "Early trek to Gomukh, the source region of the Bhagirathi River, then continue to Tapovan via a high-altitude trail. Overnight at Tapovan." },
      { day: 4, title: "Tapovan to Bhojbasa", detail: "Descend back to Bhojbasa. Overnight at campsite." },
      { day: 5, title: "Bhojbasa to Gangotri", detail: "Descend to Gangotri for an overnight rest." },
      { day: 6, title: "Departure", detail: "Drive back to Dehradun/Haridwar; the trek concludes on arrival." },
    ],
  },
  {
    slug: "kagbhusandi-lake-trek",
    name: "Kagbhusandi Lake Trek",
    image: kagbhusandiImg,
    altitude: "4500 m",
    gallery: [],
    difficulty: "Moderate",
    location: "Joshimath, Chamoli, Uttarakhand, INDIA",
    duration: "5 Days / 4 Nights",
    startEnd: "Rishikesh to Rishikesh",
    price: "18,000",
    shortDescription:
    "Reach the enchanting snowline for camping and breathtaking Himalayan views.",
    description:
    "This adventure begins and ends in Joshimath, making it an ideal base for trekkers looking to experience the thrill of mountaineering. You will reach the enchanting snowline, perfect for camping and enjoying the breathtaking views.",
    itineraryNote: GENERIC_ITINERARY_NOTE,
    itinerary: [
      { day: 1, title: "Govindghat to Ghangaria", detail: "Drive to Govindghat, then trek to Ghangaria. Overnight stay." },
      { day: 2, title: "Ghangaria to Kagbhusandi Lake", detail: "Trail through alpine terrain with changing mountain landscapes. Overnight at campsite." },
      { day: 3, title: "Kagbhusandi Lake to Ghangaria", detail: "Morning exploring the lake and surroundings, then descend back to Ghangaria. Overnight stay." },
      { day: 4, title: "Ghangaria to Govindghat", detail: "Descend to Govindghat. Overnight stay." },
      { day: 5, title: "Departure", detail: "Drive back to Dehradun/Haridwar; the trek concludes on arrival." },
    ],
  },
  {
    slug: "pangarchulla-peak-trek",
    name: "Pangarchulla Peak Trek",
    image: pangarchullaImg,
    gallery: [],
    altitude: "4500 m",
    difficulty: "Moderate",
    location: "Joshimath, Chamoli, Uttarakhand, INDIA",
    duration: "6 Days / 5 Nights", // updated to match supplied itinerary (was 5D/4N)
    startEnd: "Rishikesh to Rishikesh",
    price: "9,999",
    shortDescription:
    "An ideal base for trekkers chasing the thrill of mountaineering to the snowline.",
    description:
    "This adventure begins and ends in Joshimath, making it an ideal base for trekkers looking to experience the thrill of mountaineering. You will reach the enchanting snowline, perfect for camping and enjoying the breathtaking views.",
    itinerary: [
      { day: 1, title: "Rishikesh to Joshimath", detail: "Depart Rishikesh for Joshimath (~250 km) by private vehicle. Check in and overnight stay at a hotel in Joshimath." },
      { day: 2, title: "Joshimath to Guling Camp", detail: "Trek begins via Tugasi village to Guling camp, reaching an altitude of 2,800 m. Overnight camp." },
      { day: 3, title: "Guling Camp to Khulara Camp", detail: "Continue roughly 3 km to Khulara camp at 3,300 m. Overnight camp." },
      { day: 4, title: "Pangarchulla Peak Summit", detail: "Trek to the Pangarchulla Peak summit (4,500 m) and back to Khulara camp, covering about 6 km round trip." },
      { day: 5, title: "Return to Joshimath", detail: "Descend via Tugasi village back to Joshimath for an overnight hotel stay." },
      { day: 6, title: "Departure to Rishikesh", detail: "Depart Joshimath for Rishikesh, marking the end of the trek." },
    ],
  },
  {
    slug: "bali-pass-trek",
    name: "Bali Pass Trek",
    gallery: [],
    image: baliPassImg,
    altitude: "4900 m",
    difficulty: "Difficult",
    location: "Sankari, Uttarakhand, INDIA",
    duration: "8 Days / 7 Nights",
    startEnd: "Dehradun to Dehradun",
    price: "22,500",
    shortDescription:
    "Adventure and camping through stunning landscapes up to the snowline.",
    description:
    "An exhilarating trek that combines adventure and camping, perfect for passionate trekkers and mountaineering enthusiasts. This journey takes you from Dehradun to Dehradun, leading you through stunning landscapes and up to the snowline.",
    itineraryNote: GENERIC_ITINERARY_NOTE,
    itinerary: [
      { day: 1, title: "Dehradun to Sankri", detail: "Drive to Sankri, the starting point for the trek. Overnight stay." },
      { day: 2, title: "Sankri to Seema/Osla", detail: "Drive to Taluka, then trek through the villages of the Tons valley. Overnight at Seema/Osla campsite." },
      { day: 3, title: "Seema/Osla to Rainbasera", detail: "Continue through the valley and forested sections. Overnight camp at Rainbasera." },
      { day: 4, title: "Rainbasera to Ruinsara Tal", detail: "Trek through high-altitude terrain to the campsite near the lake. Overnight stay." },
      { day: 5, title: "Ruinsara Tal to Bali Pass Base", detail: "The trail becomes more alpine as altitude increases. Overnight at campsite." },
      { day: 6, title: "Bali Pass to Lower Dhamni", detail: "Early start for the Bali Pass crossing, then a careful descent to Lower Dhamni. Overnight stay." },
      { day: 7, title: "Lower Dhamni to Dehradun (via Yamunotri)", detail: "Descend towards the Yamunotri side via Janki Chatti, then continue towards Dehradun." },
      { day: 8, title: "Departure", detail: "Trek itinerary concludes with departure from Dehradun." },
    ],
  },
  {
    slug: "panpatia-col-trek",
    name: "Panpatia Col Trek",
    image: panpatiaImg,
    altitude: "5200 m",
    gallery: [],
    difficulty: "Difficult",
    location: "Joshimath, Chamoli, Uttarakhand, INDIA",
    duration: "12 Days / 11 Nights", // updated to match supplied itinerary (was 13D/12N)
    startEnd: "Rishikesh to Rishikesh",
    price: "45,000",
    shortDescription:
    "An incredible high-altitude journey to the snowline for camping enthusiasts.",
    description:
    "This adventure takes you from Joshimath to Rudraprayag, offering an incredible experience for trekkers. Along the way, you'll encounter stunning views and the thrill of mountaineering as you ascend to the snowline, making it a perfect choice for camping enthusiasts.",
    itinerary: [
      { day: 1, title: "Rishikesh to Joshimath", detail: "Depart Rishikesh for Joshimath (~250 km). Check in and overnight stay at a hotel." },
      { day: 2, title: "Joshimath to Uniyali Village", detail: "Trek to Uniyali village, reaching an altitude of 2,800 m." },
      { day: 3, title: "Uniyali Village to Shepherd Camp", detail: "Continue to Shepherd camp at 3,300 m." },
      { day: 4, title: "Shepherd Camp to River Side Camp", detail: "Trek to the River Side (Snout) camp at 3,500 m." },
      { day: 5, title: "River Side Camp to Moraine Camp", detail: "Continue to Moraine camp at 4,000 m." },
      { day: 6, title: "Moraine Camp to Parwati Gali Camp", detail: "Trek to Parwati Gali camp at 4,500 m." },
      { day: 7, title: "Parwati Gali Camp to Panpatia Ice Field Camp", detail: "Continue to the Panpatia ice field camp at 5,000 m — the summit approach." },
      { day: 8, title: "Panpatia Col Summit", detail: "Summit Panpatia Col (5,200 m), then descend to Sujal Sarovar (4,500 m)." },
      { day: 9, title: "Sujal Sarovar to Kachhini Khal", detail: "Trek to Kachhini Khal, between 3,800–4,000 m." },
      { day: 10, title: "Kachhini Khal to Nanu Chatti Village", detail: "Continue via Madmaheshwar to Nanu Chatti village." },
      { day: 11, title: "Nanu Chatti Village to Ranshi Village", detail: "Trek to Ranshi village for an overnight homestay." },
      { day: 12, title: "Departure to Rishikesh", detail: "Early morning departure to Rishikesh, marking the end of the trek." },
    ],
  },
  {
    slug: "roopkund-trek",
    name: "Roopkund Trek",
    image: rupkundImg,
    gallery: [],
    altitude: "4500 m",
    difficulty: "Difficult",
    location: "Lohajung, Uttarakhand, INDIA",
    duration: "6 Days / 5 Nights",
    startEnd: "Rishikesh to Rishikesh",
    price: "17,500",
    shortDescription:
    "Mountaineering and camping amid stunning landscapes to the snowline.",
    description:
    "An adventure from Karnprayag to Karnprayag, where trekkers can experience the thrill of mountaineering and camping amid stunning landscapes that reach the snowline.",
    itineraryNote: GENERIC_ITINERARY_NOTE,
    itinerary: [
      { day: 1, title: "Drive to Lohajung", detail: "Drive to Lohajung, the main base village. Overnight stay." },
      { day: 2, title: "Lohajung to Ali Bedni Bugyal", detail: "Trek via Didna village to the alpine meadows of Ali Bedni Bugyal. Overnight at campsite." },
      { day: 3, title: "Ali Bedni Bugyal to Bhagwabasa", detail: "Ascend towards the higher campsite of Bhagwabasa. Overnight stay." },
      { day: 4, title: "Roopkund", detail: "Early start for Roopkund lake; spend time around the lake, then descend to Bedni Bugyal. Overnight stay." },
      { day: 5, title: "Bedni Bugyal to Lohajung", detail: "Descend via Wan back to Lohajung. Overnight stay." },
      { day: 6, title: "Departure", detail: "Drive back to Dehradun; the trek concludes on arrival." },
    ],
  },
  {
    slug: "bhyundarkhal-trek",
    name: "Bhyundarkhal Trek",
    image: bhyundarkhalImg,
    altitude: "5200 m",
    gallery: [],
    difficulty: "Difficult",
    location: "Joshimath, Chamoli, Uttarakhand, INDIA",
    duration: "8 Days / 7 Nights",
    startEnd: "Rishikesh to Rishikesh",
    price: "30,000",
    shortDescription:
    "Mountaineering and camping amidst breathtaking landscapes to the snowline.",
    description:
    "This adventure begins and ends in Joshimath, where trekkers will experience the thrill of mountaineering and camping amidst breathtaking landscapes, reaching the snowline along the way.",
    itineraryNote: GENERIC_ITINERARY_NOTE,
    itinerary: [
      { day: 1, title: "Drive to Trek Base", detail: "Drive to the designated trek base. Overnight stay." },
      { day: 2, title: "Trek Base to Initial Campsite", detail: "Trek through forest and changing Himalayan terrain to the first campsite. Overnight stay." },
      { day: 3, title: "Acclimatization Campsite", detail: "Ascend through alpine terrain, allowing time for acclimatization and rest. Overnight stay." },
      { day: 4, title: "Approach to Bhyundarkhal", detail: "Continue to the Bhyundarkhal region through high-altitude terrain. Overnight stay at campsite." },
      { day: 5, title: "Bhyundarkhal Exploration", detail: "Early start for exploration of the Bhyundarkhal section, then return to campsite. Overnight stay." },
      { day: 6, title: "Begin Descent", detail: "Begin descent through the mountain trail to a lower campsite. Overnight stay." },
      { day: 7, title: "Descent to Trek Base", detail: "Complete the descent, return to the trek base, and drive towards Dehradun." },
      { day: 8, title: "Departure", detail: "Trek itinerary concludes with departure from Dehradun." },
    ],
  },
  {
    slug: "valley-of-flowers-hemkund-sahib",
    gallery: [],
    name: "Valley of Flowers x Hemkund Sahib",
    image: vofHemkundImg, // Make sure to define/import this variable in your file
    altitude: "4300 m",
    difficulty: "Moderate",
    badge: "Sacred Summit Trek",
    location: "Chamoli, Uttarakhand, INDIA",
    duration: "6 Days / 5 Nights", // Updated to match the 6-day itinerary provided (was 4N5D)
    startEnd: "Rishikesh to Rishikesh",
    price: "10,500", // Update with your actual pricing
    shortDescription:
    "A mesmerizing trek combining vibrant alpine meadows with a sacred high-altitude pilgrimage.",
    description:
    "Experience the dual wonders of a UNESCO World Heritage site and a revered Sikh shrine. Starting at a minimum elevation of 3,352 meters at the park entrance, this trek leads you through sprawling valleys blooming with rare alpine flowers. The journey's climax is the steep, rewarding ascent to the pristine Hemkund Sahib lake, situated at a breathtaking altitude of 4,300 meters (14,107 feet).",
    itinerary: [
      { day: 1, title: "Rishikesh to Govind Ghat", detail: "Depart from Rishikesh and drive along the Alaknanda river to Govind Ghat. Overnight stay." },
      { day: 2, title: "Govind Ghat to Ghangaria", detail: "Begin the trek from Govind Ghat, making your way up to the bustling basecamp of Ghangaria. Overnight stay." },
      { day: 3, title: "Ghangaria to Valley of Flowers", detail: "Trek into the stunning Valley of Flowers (starting at 3,352m) to explore the expansive meadows of rare flora, then return to Ghangaria." },
      { day: 4, title: "Ghangaria to Hemkund Sahib", detail: "Undertake a challenging ascent to the sacred Hemkund Sahib lake at 4,300 meters (14,107 feet). After exploring the site, descend back to Ghangaria." },
      { day: 5, title: "Ghangaria to Govind Ghat", detail: "Trek back down from Ghangaria to Govind Ghat. Overnight stay." },
      { day: 6, title: "Govind Ghat to Rishikesh", detail: "Drive from Govind Ghat back to Rishikesh, concluding the trek." },
    ],
  },
  {
    slug: "guptkhal-trek",
    gallery: [],
    name: "Gupt-Khal Trek",
    image: guptkhalImg,
    altitude: "5900 m",
    difficulty: "Difficult",
    location: "Joshimath, Chamoli, Uttarakhand, INDIA",
    duration: "12 Days / 11 Nights",
    startEnd: "Rishikesh to Rishikesh",
    price: "55,000",
    shortDescription:
    "Mountaineering and camping amidst breathtaking landscapes to the snowline.",
    description:
    "This adventure begins and ends in Joshimath, where trekkers will experience the thrill of mountaineering and camping amidst breathtaking landscapes, reaching the snowline along the way.",
    itineraryNote: GENERIC_ITINERARY_NOTE,
    itinerary: [
      { day: 1, title: "Departure", detail: "Departure from Rishikesh to Joshimath (Distance: ~250 km). Journey by Tempo Traveller or Ertiga (private vehicle for group). Check-in & Overnight stay at Hotel in Joshimath." },
      { day: 2, title: "Trek Base to Initial Campsite", detail: "Trek sterts from Joshimath to Gamshali village by vehicle 45 km through forest and changing Himalayan terrain to the first campsite. Overnight stay at Gamshali village (Altitude:~3,600 m)." },
      { day: 3, title: "Acclimatization Campsite", detail: "Gamshali to Dhamarsen Camp (distance 4 km,Altitude: ~4000 m). Ascend through alpine terrain, allowing time for acclimatization and rest. Overnight stay." },
      { day: 4, title: "Approach to Gupt-khal", detail: "Dhamarsen to Adi Udiyar Camp (distance 4-5 km, Altitude: ~4400 m). Continue to the Gupt-khal region through high-altitude terrain. Overnight stay at campsite." },
      { day: 5, title: "Gupt-khal Exploration", detail: "Adi Udiyar to Ban-kund Camp (distance 5-6 km, Altitude: ~4800 m). Early start for exploration of the Gupt-khal. Overnight stay." },
      { day: 6, title: "Beginning of Glacier", detail: "Ban-kund Camp to Ban-kund Bend Camp (distance 6 km, Altitude: ~5000 m). Beginning through the glacier trail to a uper campsite. Overnight stay." },
      { day: 7, title: "Toward ice field", detail: "Ban-kung Bend Camp to Gar Camp (distance 6 km, Altitude: ~5200 m). Continue toward the Gupt-khal ice field camp at 5,200 m." },
      { day: 8, title: "Base Camp", detail: "Gar Camp to Gupt-khal base camp (distance 5 km, Altitude: ~5700 m). Magnificent view of the iec field & Avalanche" },
      { day: 9, title: "Gupt-khal Summit day", detail: "Base Camp to Gupt-khal summit (Altitude: ~5900 m). Complete Gupt-khal trek summit descent toward the Nakthani Glacier Camp (distance 6 km, Altitude: ~ 4600 m)" },
      { day: 10, title: "Descent toward Shepherd Camp", detail: "Nakthani Camp to Shepherd Camp (distance 8 km, Altitude: ~4000 m) " },
      { day: 11, title: "Mana Village", detail: "Shepherd Camp to Mana village (distance 8 km, Altitude: ~3200 m) same day back to Joshimath. Overnight stay at Hotel" },
      { day: 12, title: "Departure", detail: "Trek itinerary concludes with unforgettable memories. Next day erly morning departure to Rishikesh."},
    ],
  },
  {
    slug: "auli-gorson-bugyal-trek",
    name: "Auli Gorson Bugyal Trek",
    image: auliImg,
    gallery: [],
    altitude: "3500 m",
    difficulty: "Easy",
    location: "Auli, Uttarakhand, INDIA",
    duration: "3 Days / 2 Nights",
    startEnd: "Rishikesh to Rishikesh",
    price: "9,999", 
    shortDescription:
    "Ride Asia's longest ropeway and trek through lush meadows with panoramic views of Nanda Devi.",
    description:
    "An easy and inspiring trek perfect for beginners. Ride Asia's longest and highest ropeway to Auli, and hike up to Gorson Bugyal. Enjoy magnificent, unobstructed views of the Nanda Devi, Hathi-Ghodi, Dronagiri, and Chaukhamba peaks from the sprawling alpine meadows.",
    itineraryNote: GENERIC_ITINERARY_NOTE,
    itinerary: [
        { day: 1, title: "Rishikesh to Joshimath/Auli", detail: "Depart from Rishikesh. En route, stop at Devprayag to witness the sacred confluence of the Bhagirathi and Alaknanda rivers. Arrive in Joshimath/Auli for an overnight stay." },
        { day: 2, title: "Auli to Gorson Bugyal", detail: "Experience the thrill of riding Asia's largest ropeway in Auli. Begin a pleasant trek through dense oak and coniferous forests to reach the vast meadows of Gorson Bugyal (3,500 m). Savor views of towering Himalayan peaks before returning to your accommodation for the night." },
        { day: 3, title: "Joshimath to Rishikesh", detail: "After breakfast, begin the scenic drive back down to Rishikesh, concluding your Himalayan weekend trek." },
      ],
    },
    {
      slug: "garur-peak-expedition",
      name: "Garur Peak Expedition",
      image: garurPeakImg, // Make sure to import this at the top of your file
      altitude: "6200 m", //[cite: 1]
      difficulty: "Difficult",
      location: "Joshimath, Uttarakhand, INDIA", //[cite: 1]
      duration: "11 Days / 10 Nights", 
      startEnd: "Rishikesh to Rishikesh", //[cite: 1]
      gallery: [garurImg2, garurImg3, garurImg4, garurImg5,garurImg6,garurImg7],
    price: "60,000",
    shortDescription:
      "A challenging 6,200m expedition featuring acclimatization climbs and stunning glacier views.",
    description:
      "This rigorous day-returns program takes you deep into the Garhwal Himalayas. You will acclimatize with a climb to Rishi Kund (Bagini Glacier) before pushing for the 6,200m summit of Garur Peak.", //[cite: 1]
    itineraryNote: GENERIC_ITINERARY_NOTE,
    itinerary: [
      { day: 1, title: "Drive to Joshimath", detail: "Reaching Joshimath (300km). Check in & overnight stay at a hotel in Joshimath." }, //[cite: 1]
      { day: 2, title: "Joshimath to Dronagiri Village", detail: "Travel 45 km by vehicle to Ruenig village, then begin a 4 km trek to Dronagiri village." }, //[cite: 1]
      { day: 3, title: "Dronagiri Village to Longa Toli", detail: "Trek 6 km from Dronagiri village (3,800m) to Longa Toli. Overnight stay at the camp." }, //[cite: 1]
      { day: 4, title: "Longa Toli to Garur Base Camp", detail: "Trek 6 km from Longa Toli (4,200m) to Garur base camp. Overnight stay." }, //[cite: 1]
      { day: 5, title: "Summit Rishi Kund", detail: "Trek from Garur base camp (4,400m) to summit Rishi Kund (Bagini Glacier) and return to the same camp (4 km each way)." }, //[cite: 1]
      { day: 6, title: "Rest and Acclimatization", detail: "Rest day reserved for acclimatization and climbing activities." }, //[cite: 1]
      { day: 7, title: "Garur Base Camp to Advance Camp", detail: "Trek from the base camp up to the advance camp in preparation for the summit push." }, //[cite: 1]
      { day: 8, title: "Garur Peak Summit", detail: "Push from advance camp to the Garur peak summit (6,200m), returning to Garur base camp the same day." }, //[cite: 1]
      { day: 9, title: "Garur Base Camp to Dronagiri Village", detail: "Descend from the base camp back to Dronagiri village for an overnight camp stay." }, //[cite: 1]
      { day: 10, title: "Dronagiri Village to Joshimath", detail: "Complete the descent and travel back to Joshimath." }, //[cite: 1]
      { day: 11, title: "Departure", detail: "Departure to Rishikesh. The trip ends with unforgettable memories." }, //[cite: 1]
    ],
  }
  ];
  
  // Featured / highlight routes mentioned on the source site. Real itinerary
  // and cost data for Gupt Khal Expedition has since been supplied, but no
  // trek image was — so it's kept here rather than promoted into `treks`
  // (every trek card/detail page assumes an image). Add one to
  // /src/assets/treks/ and move this into `treks` (with its itinerary) once
  // available.
  export const FEATURED_ADVENTURE_SLUGS = ["valley-of-flowers-hemkund-sahib",
    "auli-gorson-bugyal-trek"
  ];
  

export const getTrekBySlug = (slug) => treks.find((t) => t.slug === slug);
