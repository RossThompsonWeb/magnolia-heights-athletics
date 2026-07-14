export interface AthleticsForm {
  id: string;
  title: string;
  description: string;
  url: string;
}

export const athleticsForms: AthleticsForm[] = [
  {
    id: "concussion",
    title: "Concussion Form",
    description:
      "Required concussion information and acknowledgment for Magnolia Heights student-athletes and families.",
    url: "https://4.files.edl.io/f00f/07/19/21/183141-89b041b3-4854-48a6-9713-8cafab934b34.pdf",
  },
  {
    id: "parent-consent",
    title: "Parent Consent Form",
    description:
      "Parent/guardian consent form required for Magnolia Heights student-athletes.",
    url: "https://4.files.edl.io/20ea/04/08/25/154642-cf04ae77-020a-49af-8064-50970b70858e.pdf",
  },
  {
    id: "hall-of-fame",
    title: "Hall of Fame Nomination Form",
    description:
      "Nominate alumni, coaches, or contributors for the Magnolia Heights Athletic Hall of Fame.",
    url: "https://4.files.edl.io/a914/06/04/26/164847-f4658d8c-ac98-48a1-a058-ab7450b47c69.pdf",
  },
];
