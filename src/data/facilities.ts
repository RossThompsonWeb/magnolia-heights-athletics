import { images } from "./images";
import type { Facility } from "./types";

export const facilities: Facility[] = [
  {
    id: "stadium",
    name: "Football Stadium",
    description:
      "Home of Chiefs football with seating for fans, a modern press box, and championship-level playing surface.",
    image: images.stadium,
  },
  {
    id: "gymnasium",
    name: "Gymnasium",
    description:
      "A state-of-the-art gym hosting basketball, volleyball, and community events with seating for hundreds of fans.",
    image: images.gymnasium,
  },
  {
    id: "baseball",
    name: "Baseball Field",
    description:
      "Competition-ready baseball facility with dugouts, batting cages, and spectator areas for families and fans.",
    image: images.baseball,
  },
  {
    id: "softball",
    name: "Softball Field",
    description:
      "Dedicated softball field with quality infield, outfield fencing, and team areas for Lady Chiefs softball.",
    image: images.softball,
  },
  {
    id: "tennis",
    name: "Tennis Courts",
    description:
      "Multiple tennis courts supporting varsity competition and year-round player development.",
    image: images.tennis,
  },
  {
    id: "training",
    name: "Training Room",
    description:
      "Athletic training facilities supporting injury prevention, recovery, and peak performance for all sports.",
    image: images.training,
  },
];
