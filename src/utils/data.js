import { HiOutlineDesktopComputer } from "react-icons/hi";
import { CiMobile1 } from "react-icons/ci";
import { MdWorkspacesOutline } from "react-icons/md";

export const projectExperience = [
  {
    name: "Web Development",
    projects: 10,
    icon: HiOutlineDesktopComputer,
    bg: "#286F6C",
  },
  {
    name: "Mobile App Design",
    projects: 5,
    icon: CiMobile1,
    bg: "#EEC048",
  },
  {
    name: "UI/UX Design",
    projects: 8,
    icon: MdWorkspacesOutline,
    bg: "#F26440",
  },
];

export const WhatDoIHelp = [
  "I help you find the right solution and bring your product to life. I use design-driven development to craft digital products that are performant, scalable, and delightful to use.",
  "From backend architecture with Spring Boot to pixel-perfect Flutter interfaces, I bridge engineering and design to deliver complete, production-ready applications.",
];

export const workExp = [
  {
    place: "Personal Projects",
    tenure: "2022 — Present",
    role: "Full Stack Developer",
    detail:
      "Building complete SaaS platforms and web applications using Vue.js and Spring Boot, covering frontend design to backend architecture and cloud deployment pipelines.",
  },
  {
    place: "Mobile Development",
    tenure: "2023 — Present",
    role: "Flutter Developer",
    detail:
      "Designing and building cross-platform mobile applications with Flutter and Dart, using Freezed for robust state management and delivering native-quality experiences on iOS & Android.",
  },
  {
    place: "Freelance",
    tenure: "2021 — Present",
    role: "UI/UX Designer & Developer",
    detail:
      "Creating end-to-end digital experiences for clients: wireframes, design systems in Figma, and full implementation with Vue.js, Bootstrap and payment integrations (FedaPay).",
  },
];

export const comments = [
  {
    name: "Akossiwa D.",
    post: "Product Manager",
    comment:
      "Justin delivered a complete real estate platform that exceeded our expectations. The attention to detail in both design and code quality was remarkable. Highly recommend working with him.",
    img: "https://randomuser.me/api/portraits/women/75.jpg",
  },
  {
    name: "Marie K.",
    post: "Director, Mains d'Or Plus",
    comment:
      "The booking platform Justin built for our institute transformed how we manage appointments. Clean UI, smooth UX, and flawless payment integration with FedaPay. Outstanding work.",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Kofi A.",
    post: "Startup Founder",
    comment:
      "Working with Justin on the mobile app was a seamless experience. He has a strong understanding of Flutter architecture and delivered a polished podcast player on time and on budget.",
    img: "https://randomuser.me/api/portraits/men/83.jpg",
  },
  {
    name: "Sèna M.",
    post: "Creative Director",
    comment:
      "Justin has a rare combination of technical depth and design sensibility. He built our web platform from scratch and the result was beyond what we imagined. Great communication throughout.",
    img: "https://randomuser.me/api/portraits/women/56.jpg",
  },
  {
    name: "David O.",
    post: "CTO, TechBenin",
    comment:
      "A highly skilled developer who understands business needs. Justin integrated Spring Boot APIs with our Vue.js frontend seamlessly, with clean, maintainable code. Will work together again.",
    img: "https://randomuser.me/api/portraits/men/78.jpg",
  },
];

export const sliderSettings = {
  dots: true,
  infinite: false,
  speed: 1000,
  slidesToShow: 3,
  slidesToScroll: 1,
  initialSlide: 0,
  touchMove: true,
  useCSS: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
        dots: true,
      },
    },
    {
      breakpoint: 1000,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        initialSlide: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};