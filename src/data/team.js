// Source: provided asset photos + existing Snowline Trekkers "Meet the Team" section.
// No names were supplied for either team member — only role titles and photos.
// Add names/bios here once supplied instead of inventing them.

import managerImg from "../assets/team/manager.webp";
import guideImg from "../assets/team/expedition-guide.webp";

export const team = [
  {
    role: "Manager",
    image: managerImg,
    bio: "Committed to creating meaningful, authentic travel experiences that connect trekkers with the mountains and with each other.",
    phone: "+919410365281",
  },
  {
    role: "Expedition Guide",
    image: guideImg,
    bio: "Years of experience in the travel industry, crafting customized itineraries for trekkers of every level heading beyond the snowline.",
    // The source site lists two inconsistent numbers for this role (one is
    // likely a typo). Using the verified company number instead of guessing.
    phone: "+916396891927",
  },
];
