import React from "react";

export interface NavLink {
  id: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Will match react-icons or lucide icons
  metallicColor: string; // e.g. "from-blue-500/20 to-transparent"
  highlightColor: string; // e.g. "border-cyan-500" or "border-red-500"
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  tag: "Inox" | "Ferro" | "Estrutura" | "Design";
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface ClientPartner {
  id: string;
  name: string;
  logoText: string;
}
