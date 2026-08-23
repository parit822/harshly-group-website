export interface ContactCard {
  title: string;
  value: string;
  description: string;
  icon: string;
  link?: string;
}

export interface ContactInfo {
  hero: {
    badge: string;
    title: string;
    description: string;
    primaryButton: string;
    secondaryButton: string;
    image: string;
  };

  contactCards: {
    office: ContactCard;
    phone: ContactCard;
    email: ContactCard;
    hours: ContactCard;
  };
}

export const CONTACT_DATA: ContactInfo = {
  hero: {
    badge: "CONTACT US",

    title: "Let's Build the Future Together",

    description:
      "Whether you're planning a large infrastructure project, engineering consultancy, technology solution, or business collaboration, our team is ready to help you.",

    primaryButton: "Get in Touch",

    secondaryButton: "Download Brochure",

    image: "/images/contact/contact-hero.webp",
  },

  contactCards: {
    office: {
      title: "Head Office",

      value: "Ref. Office- 17 Avadhpuri, bareilly  - 243001 , Utter Pradesh  ( India)",

      description: "Visit our corporate headquarters.",

      icon: "MapPin",

      link: "https://www.google.com/maps/place/Awadhpuri,+Varanasi,+Uttar+Pradesh+221001/@25.29752,83.0027159,17z/data=!3m1!4b1!4m10!1m2!2m1!1sRef.+Office-+17+Avadhpuri,+bareilly++-+243001+,+Utter+Pradesh++(+India)!3m6!1s0x398e31e515f2990b:0x9e4fd5cc1f79a91a!8m2!3d25.2975629!4d83.0052799!15sCkVSZWYuIE9mZmljZS0gMTcgQXdhZGhwdXJpLCBiYXJlaWxseSAtIDI0MzAwMSAsIFV0dGFyIFByYWRlc2ggKCBJbmRpYSmSAQxuZWlnaGJvcmhvb2TgAQA!16s%2Fg%2F11b8yd8f2r?entry=ttu&g_ep=EgoyMDI2MDcyMS4wIKXMDSoASAFQAw%3D%3D",
    },

    phone: {
      title: "Call Us",

      value: "+91 98765 43210",

      description: "Monday - Saturday",

      icon: "Phone",

      link: "tel:+919289911132",
    },

    email: {
      title: "Email Us",

      value: "Contact@harshlygroup.com",

      description: "We'll reply within 24 hours.",

      icon: "Mail",

      link: "mailto:Contact@harshlygroup.com",
    },

    hours: {
      title: "Working Hours",

      value: "09:00 AM - 06:00 PM",

      description: "Sunday Closed",

      icon: "Clock3",
    },
  },
};
