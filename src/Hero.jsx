import React from "react";
import { MapPin, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import photo from "./Image.jpeg";

//trés important 
export const NUMERO_WHATSAPP = "242064268862";
export const WA_LIEN = `https://wa.me/${NUMERO_WHATSAPP}`;

export const LIENS = [
    { label: "La carte", href: "#carte" },
    { label: "Le lieu", href: "#lieu" },
    { label: "Infos pratiques", href: "#infos" },
];

const IMAGE_FOND = photo;

export default function Hero() {
    return (
        <div className="relative min-h-[calc(100vh-68px)] w-full overflow-hidden bg-[#0a2d20] font-sans text-[#f3efe6]">
            {/* ---------- Image de fond + voile vert ---------- */}
            {IMAGE_FOND && (
                <img
                    src={IMAGE_FOND}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b3a2a]/80 via-[#0b3a2a]/70 to-[#072619]/90" />

            {/* ---------- Section hero ---------- */}
            <section
                id="top"
                className="relative z-10 mx-auto flex min-h-[calc(100vh-68px)] max-w-[1200px] flex-col items-center justify-center px-6 py-16 text-center"
            >
                <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#c9a45c]">
                    Restaurant · Brazzaville, Congo
                </p>

                <h1 className="mt-6 font-['Lora',Georgia,serif] text-5xl font-normal leading-[1.1] text-[#f3efe6] sm:text-6xl md:text-7xl">
                    Le Jardin des Saveurs
                </h1>

                <div className="mt-8 h-px w-20 bg-[#c9a45c]/60" />

                <p className="mt-8 max-w-[570px] text-lg leading-relaxed text-[#f3efe6]/85 md:text-[20px]">
                    Cuisine française et internationale au cœur de Brazzaville. Une table
                    chaleureuse, des produits frais et une carte avec des options
                    végétariennes, tous les jours de 8h à 23h.
                </p>

                <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
                    <a
                        href={WA_LIEN}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 rounded-full bg-[#0f5a3f] px-8 py-4 text-[17px] font-semibold text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#13694a]"
                    >
                        <FaWhatsapp size={22} aria-hidden="true" />
                        Écrire sur WhatsApp
                    </a>
                    <a
                        href="#carte"
                        className="inline-flex items-center rounded-full border border-white/70 px-8 py-4 text-[17px] font-semibold text-white transition-colors hover:bg-white/10"
                    >
                        Voir la carte
                    </a>
                </div>

                <ul className="mt-12 flex flex-col items-center gap-3 text-[15px] text-[#f3efe6]/85 sm:flex-row sm:gap-10">
                    <li className="flex items-center gap-2">
                        <MapPin size={16} className="text-[#c9a45c]" aria-hidden="true" />
                        En face de l’hôtel Olympic Palace
                    </li>
                    <li className="flex items-center gap-2">
                        <Clock size={16} className="text-[#c9a45c]" aria-hidden="true" />
                        Tous les jours · 8h – 23h
                    </li>
                </ul>
            </section>
        </div>
    );
}