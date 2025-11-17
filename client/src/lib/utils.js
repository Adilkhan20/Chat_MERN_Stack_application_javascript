import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const colors = [
  "bg-[#f12a6f] text-[#ff606e] border-[1px] border-[#ff606faa]",
  "bg-[#ff6062a] text-[#ff606a] border-[1px] border-[#ff606abb]",
  "bg-[#606aa2a] text-[#606a01] border-[1px] border-[#606aabb]",
  "bg-[#4cc9f0a] text-[#4cc9f0] border-[1px] border-[#4cc9f0bb]",
];   
 
export const getColor = (color) => {
  if (color >= 0 && color < colors.length) {
    return colors[color];
  }
  return colors[0]; // Fallback to the first color if out of range
};
