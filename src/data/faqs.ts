export interface FaqItem {
  id: string;
  category: "Glass Blocks" | "Custom Showers" | "Installation & Permits" | "Pricing & Warranty";
  question: string;
  answer: string;
}

export const faqsData: FaqItem[] = [
  {
    id: "faq-gb-1",
    category: "Glass Blocks",
    question: "Are glass block windows energy efficient and secure?",
    answer:
      "Yes, absolutely. Modern engineered glass blocks feature dual-sealed hollow air cavities that yield R-values up to 3.2, comparable to thermal double-pane windows. Additionally, when installed with structural mortar or vinyl grid frameworks, they provide exceptional impact resistance and home security.",
  },
  {
    id: "faq-gb-2",
    category: "Glass Blocks",
    question: "Can glass block walls be built without traditional mortar?",
    answer:
      "Yes. We offer continuous thermally broken aluminum and vinyl grid framing systems (mortarless installation) for clean line precision, faster installation, and superior seismic flexibility.",
  },
  {
    id: "faq-sh-1",
    category: "Custom Showers",
    question: "What is the difference between 3/8\" and 1/2\" heavy glass showers?",
    answer:
      "3/8\" (10mm) is the industry standard heavy glass offering crisp rigidity and elegant aesthetics. 1/2\" (12mm) is luxury structural grade glass providing extra weight, superior sound deadening, and zero flex on taller panels up to 96 inches.",
  },
  {
    id: "faq-sh-2",
    category: "Custom Showers",
    question: "How do I prevent water spots on frameless shower glass?",
    answer:
      "All our glass shower enclosures feature factory-applied hydrophobic protective seals (EnduroShield) that repel hard water minerals, soap scum, and oils, reducing cleaning effort by up to 90%.",
  },
  {
    id: "faq-in-1",
    category: "Installation & Permits",
    question: "Do you handle measuring, permits, and professional installation?",
    answer:
      "Yes. We provide complete turnkey service across Texas. Our master glaziers perform 3D laser field measuring, engineer submittals for city permits, and execute white-glove dustless installation.",
  },
  {
    id: "faq-pr-1",
    category: "Pricing & Warranty",
    question: "What warranties are included with First Impression Glass products?",
    answer:
      "We provide a 15-Year Manufacturer Warranty on all structural glass blocks and glass panels, plus a Lifetime Workmanship & Hardware Guarantee on all shower enclosures and custom installations.",
  },
];
