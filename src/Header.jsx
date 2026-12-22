import React, { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import logo from "./logo-gecko-lune.png";

// très important
export const NUMERO_WHATSAPP = "242064268862";
export const WA_LIEN = `https://wa.me/${NUMERO_WHATSAPP}`;

export const LIENS = [
    { label: "La carte", href: "#carte" },
    { label: "Le lieu", href: "#lieu" },
    { label: "Infos pratiques", href: "#infos" },
];

const IDS = LIENS.map((l) => l.href.slice(1));
const HEADER_H = 68;

export default function Header() {
    const [active, setActive] = useState("");
    const verrou = useRef(null); // évite le clignotement pendant le scroll après un clic

    // Scroll-spy : détecte la section en cours pendant le défilement
    useEffect(() => {
        const maj = () => {
            if (verrou.current) return;

            // Tout en bas de la page : on force la dernière section
            const basDePage =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            if (basDePage) {
                setActive(IDS[IDS.length - 1]);
                return;
            }

            let courant = "";
            for (const id of IDS) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= HEADER_H + 80) courant = id;
            }
            setActive(courant);
        };

        maj();
        window.addEventListener("scroll", maj, { passive: true });
        window.addEventListener("resize", maj);
        return () => {
            window.removeEventListener("scroll", maj);
            window.removeEventListener("resize", maj);
        };
    }, []);

    // Au clic : le trait s'allume tout de suite, puis le scroll-spy reprend la main
    const auClic = (id) => {
        setActive(id);
        clearTimeout(verrou.current);
        verrou.current = setTimeout(() => {
            verrou.current = null;
        }, 900);
    };

    return (
        <>
            <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/30 bg-[#e9ece6]/80 backdrop-blur-md">
                <nav className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-6">
                    <a href="#haut" className="flex items-center gap-3">
                        <img
                            src={logo}
                            alt="Le Jardin des Saveurs"
                            width="45"
                            height="45"
                            className="h-12 w-12 object-contain"
                        />
                        <span className="leading-tight">
                            <span className="block font-['Lora',Georgia,serif] text-[19px] text-[#1f3d31]">
                                Le Jardin des Saveurs
                            </span>
                            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6b7a72]">
                                Brazzaville
                            </span>
                        </span>
                    </a>

                    <div className="flex h-full items-center gap-8">
                        <ul className="hidden h-full items-stretch gap-8 md:flex">
                            {LIENS.map((l) => {
                                const id = l.href.slice(1);
                                const actif = active === id;
                                return (
                                    <li key={l.href} className="relative flex items-center">
                                        {/* Le petit trait en bas du header */}
                                        <span
                                            aria-hidden="true"
                                            className={`absolute bottom-[15px] left-0 right-0 h-[3px] origin-center rounded-t-full bg-[#0f5a3f] transition-transform duration-200 ${actif ? "scale-x-100" : "scale-x-0"
                                                }`}
                                        />
                                        <a
                                            href={l.href}
                                            onClick={() => auClic(id)}
                                            aria-current={actif ? "true" : undefined}
                                            className={`text-[15px] transition-colors hover:text-[#0f5a3f] ${actif ? "font-semibold text-[#0f5a3f]" : "text-[#3f5a4d]"
                                                }`}
                                        >
                                            {l.label}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                        <a
                            href={WA_LIEN}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#0f5a3f] px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#13694a]"
                        >
                            <FaWhatsapp size={18} aria-hidden="true" />
                            WhatsApp
                        </a>
                    </div>
                </nav>
            </header>

            {/* Espace pour compenser le header fixe */}
            <div className="h-[68px]" />
        </>
    );
}