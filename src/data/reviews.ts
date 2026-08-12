export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  projectType: string;
  verified: boolean;
}

export interface VideoTestimonial {
  id: string;
  title: string;
  clientName: string;
  location: string;
  thumbnail: string;
  videoDuration: string;
  youtubeId: string;
}

export const reviewsData: ReviewItem[] = [
  {
    id: "r1",
    name: "Marcus Vance",
    role: "Lead Architect, Vance & Partners",
    location: "Austin, TX",
    rating: 5,
    date: "October 2024",
    comment:
      "First Impression Glass executed our complex structural glass block atrium wall with absolute perfection. Their engineering team verified code specs and delivered tolerances within 1/16 of an inch. Unmatched craftsmanship.",
    projectType: "Glass Block Facade",
    verified: true,
  },
  {
    id: "r2",
    name: "Eleanor Vance-Sterling",
    role: "Homeowner",
    location: "Westlake Hills, TX",
    rating: 5,
    date: "September 2024",
    comment:
      "The custom frameless glass shower enclosure transformed our master bath into a 5-star spa experience. The heavy glass quality and champagne gold hardware feel incredibly solid. Installers were prompt, clean, and courteous.",
    projectType: "Custom Shower Suite",
    verified: true,
  },
  {
    id: "r3",
    name: "David Sterling",
    role: "Commercial Developer",
    location: "Houston, TX",
    rating: 5,
    date: "August 2024",
    comment:
      "We contracted them for 14 corporate boardroom glass partition walls. Delivered on schedule, under budget, and the sound insulation (STC rating) exceeded our acoustic consultant's expectations.",
    projectType: "Commercial Glass Walls",
    verified: true,
  },
  {
    id: "r4",
    name: "Sarah Jenkins",
    role: "Interior Designer",
    location: "Dallas, TX",
    rating: 5,
    date: "July 2024",
    comment:
      "I recommend First Impression Glass to every high-end residential client. Their custom fluted glass doors and glass flooring steps add that breathtaking luxury architectural wow-factor.",
    projectType: "Decorative & Flooring Glass",
    verified: true,
  },
];

export const videoTestimonials: VideoTestimonial[] = [
  {
    id: "v1",
    title: "Luxury Estate Glass Block Wall Transformation",
    clientName: "Robert & Clara Montgomery",
    location: "Austin, TX",
    thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    videoDuration: "2:15",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: "v2",
    title: "Frameless Spa Shower Enclosure Walkthrough",
    clientName: "Elena Rostova",
    location: "Houston, TX",
    thumbnail: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
    videoDuration: "1:48",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: "v3",
    title: "Commercial Office Acoustic Glass Partition Installation",
    clientName: "Vanguard Tech HQ",
    location: "Dallas, TX",
    thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    videoDuration: "3:04",
    youtubeId: "dQw4w9WgXcQ",
  },
];
