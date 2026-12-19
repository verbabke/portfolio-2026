export const portfolioPages = {
  about: {
    title: "About",
    panels: [
      {
        paragraphs: [
          {
            text: "Hello! My name is Bjorn Verbakel. I'm an HBO-ICT student at Fontys University of Applied Sciences in Eindhoven. I started my studies interested in front-end development, during which I also gained an interest in 3D modeling. This led me to combining the two to create 3D web projects.",
          },
        ],
      },
      {
        paragraphs: [
          {
            title: "Current Focus",
            text: "Over time, my focus has expanded beyond the browser into creating something more tangible. Through 3D printing, electronics projects, and my minor at Fontys Engineering, I've been using my 3D-skills to bring my projects into life.",
          },
        ],
      },
    ],
    links: [
      {
        label: "Contact me",
        to: "/contact/",
      },
    ],
  },
  contact: {
    title: "Contact",
    panels: [
      {
        paragraphs: [
          {
            text: "If you have an opportunity, project idea, or question about my work, I'd be glad to hear from you!",
          },
        ],
      },
    ],
    links: [
      {
        label: "Email",
        href: "mailto:contact@bjornverbakel.com",
      },
      {
        label: "GitHub",
        href: "https://github.com/verbabke",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/bjorn-verbakel",
        external: true,
      },
    ],
  },
};
