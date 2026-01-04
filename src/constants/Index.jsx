import { BotMessageSquare } from "lucide-react";
import { BatteryCharging } from "lucide-react";
import { Fingerprint } from "lucide-react";
import { ShieldHalf } from "lucide-react";
import { PlugZap } from "lucide-react";
import { GlobeLock, Mail, Phone  } from "lucide-react";

import user1 from "../assets/profile-pitures/user1.jpg";
import user2 from "../assets/profile-pitures/user2.jpg";
import user3 from "../assets/profile-pitures/user3.jpg";
import user4 from "../assets/profile-pitures/user4.jpg";
import user5 from "../assets/profile-pitures/user5.jpg";
import user6 from "../assets/profile-pitures/user6.jpg";

export const navItems = [
  { label: "Features", href: "/#features" },
  { label: "Workflow", href: "/#Workflow" },
  { label: "Pricing", href: "/#Pricing" },
  { label: "Subscribe", href: "/subscribe" },
  { label: "Testimonials", href: "/#Testimonials" },
  { label: "Languages", href: "/languages" },
  { label: "Sign In", href: "/signin" },
  { label: "Create an account", href: "/signup" },
];

export const testimonials = [
  {
    user: "John Doe",
    company: "Stellar Solutions",
    image: user1,
    text: "I am extremely satisfied with the services provided. The team was responsive, professional, and delivered results beyond my expectations.",
  },
  {
    user: "Jane Smith",
    company: "Blue Horizon Technologies",
    image: user2,
    text: "I couldn't be happier with the outcome of our project. The team's creativity and problem-solving skills were instrumental in bringing our vision to life",
  },
  {
    user: "David Johnson",
    company: "Quantum Innovations",
    image: user3,
    text: "Working with this company was a pleasure. Their attention to detail and commitment to excellence are commendable. I would highly recommend them to anyone looking for top-notch service.",
  },
  {
    user: "Ronee Brown",
    company: "Fusion Dynamics",
    image: user4,
    text: "Working with the team at XYZ Company was a game-changer for our project. Their attention to detail and innovative solutions helped us achieve our goals faster than we thought possible. We are grateful for their expertise and professionalism!",
  },
  {
    user: "Michael Wilson",
    company: "Visionary Creations",
    image: user5,
    text: "I am amazed by the level of professionalism and dedication shown by the team. They were able to exceed our expectations and deliver outstanding results.",
  },
  {
    user: "Emily Davis",
    company: "Synergy Systems",
    image: user6,
    text: "The team went above and beyond to ensure our project was a success. Their expertise and dedication are unmatched. I look forward to working with them again in the future.",
  },
];

export const features = [
  {
    icon: <BotMessageSquare />,
    text: "Drag-and-Drop Interface",
    description:
      "Easily design and arrange your VR environments with a user-friendly drag-and-drop interface.",
  },
  {
    icon: <Fingerprint />,
    text: "Multi-Platform Compatibility",
    description:
      "Build VR applications that run seamlessly across multiple platforms, including mobile, desktop, and VR headsets.",
  },
  {
    icon: <ShieldHalf />,
    text: "Built-in Templates",
    description:
      "Jumpstart your VR projects with a variety of built-in templates for different types of applications and environments.",
  },
  {
    icon: <BatteryCharging />,
    text: "Real-Time Preview",
    description:
      "Preview your VR application in real-time as you make changes, allowing for quick iterations and adjustments.",
  },
  {
    icon: <PlugZap />,
    text: "Collaboration Tools",
    description:
      "Work together with your team in real-time on VR projects, enabling seamless collaboration and idea sharing.",
  },
  {
    icon: <GlobeLock />,
    text: "Analytics Dashboard",
    description:
      "Gain valuable insights into user interactions and behavior within your VR applications with an integrated analytics dashboard.",
  },
];

export const checklistItems = [
  {
    title: "Code merge made easy",
    description:
      "Track the performance of your VR apps and gain insights into user behavior.",
  },
  {
    title: "Review code without worry",
    description:
      "Track the performance of your VR apps and gain insights into user behavior.",
  },
  {
    title: "AI Assistance to reduce time",
    description:
      "Track the performance of your VR apps and gain insights into user behavior.",
  },
  {
    title: "Share work in minutes",
    description:
      "Track the performance of your VR apps and gain insights into user behavior.",
  },
];

export const pricingOptions = [
  {
    title: "Free",
    price: "₹0",
    Discount: "",
    features: [
      "Private board sharing",
      "5 Gb Storage",
      "Web Analytics",
      "Private Mode",
    ],
  },
  {
    title: "Pro",
    price: "₹1599",
    Discount: "10% OFF",
    features: [
      "Private board sharing",
      "10 Gb Storage",
      "Web Analytics (Advance)",
      "Private Mode",
    ],
  },
  {
    title: "Enterprise",
    price: "₹2999",
    Discount: "20% Off ",
    features: [
      "Private board sharing",
      "Unlimited Storage",
      "High Performance Network",
      "Private Mode",
      "Enjoy Your Custom Domain",
    ],
  },
];

export const resourcesLinks = [
  { href: "#", text: "Getting Started" },
  { href: "#", text: "Documentation" },
  { href: "#", text: "Tutorials" },
  { href: "#", text: "API Reference" },
  { href: "#", text: "Community Forums" },
];

export const platformLinks = [
  { href: "/#features", text: "Features" },
  { href: "/#Workflow", text: "Workflow" },
  { href: "/#Pricing", text: "Pricing" },
  { href: "/#Testimonials", text: "Testimonials" },
  { href: "/languages", text: "Languages" },
  { href: "/subscribe", text: "Subscribe" },
];

export const contactusLinks = [
  { href: "mailto:vikas9prajapati@gmail.com", text: "Email: vikas9prajapati@gmail.com", icon: '✉️' },
  { href: "tel:+919718786607", text: "Phone: +91 97187 86607", icon: '📞' },
  { href: "https://www.facebook.com/", text: "Facebook : Vikas Prajapati", icon: '📘' },
  { href: "https://www.instagram.com/", text: "Instagram : Vikas___prajapati_09", icon: '📸' },
  { href: "https://twitter.com/", text: "Twitter", icon: '🐦' },
];