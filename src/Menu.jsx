import React from "react";
import plat1 from "./Plat1.jpg";
import plat2 from "./Plat2.jpg";
import plat3 from "./Plat3.jpg";
import plat4 from "./Plat4.jpg";
import plat5 from "./Plat5.jpg";
import plat6 from "./Plat6.jpg";
import plat7 from "./Plat7.jpg";
import plat8 from "./Plat8.jpg";
import plat9 from "./Plat9.jpg";
import plat10 from "./Plat10.jpg";
import plat11 from "./Plat11.jpg";
import plat12 from "./Plat12.jpg";





/* ===== À MODIFIER ICI ===== */
const NUMERO_WHATSAPP = "242066156886"; // format international, sans + ni espaces

// photo: collez le lien de l'image du plat (laisser "" pour garder l'icône d'attente)
const CARTE = [
    {
        titre: "Entrées",
        plats: [
            { nom: "Salade de chèvre chaud", veg: true, desc: "Mesclun, chèvre gratiné, noix, vinaigrette au miel", prix: "4 500", photo: plat1 },
            { nom: "Velouté de courge au gingembre", veg: true, desc: "Courge rôtie, crème légère, huile de sésame", prix: "3 500", photo: plat2 },
            { nom: "Crevettes sautées à l’ail", veg: false, desc: "Crevettes fraîches, ail, persil, citron vert", prix: "6 500", photo: plat3 },
            { nom: "Bruschetta tomates et basilic", veg: true, desc: "Pain grillé, tomates fraîches, basilic, huile d’olive", prix: "3 000", photo: plat4, },
        ],
    },
    {
        titre: "Plats",
        plats: [
            { nom: "Poulet braisé, sauce moutarde", veg: false, desc: "Poulet fermier, pommes de terre sautées, salade verte", prix: "8 500", photo: plat5 },
            { nom: "Capitaine grillé, beurre citronné", veg: false, desc: "Filet de capitaine, riz parfumé, légumes du marché", prix: "11 000", photo: plat6 },
            { nom: "Filet de bœuf au poivre vert", veg: false, desc: "Bœuf tendre, sauce au poivre vert, gratin dauphinois", prix: "13 500", photo: plat7 },
            { nom: "Pâtes fraîches aux champignons", veg: true, desc: "Crème légère, champignons de Paris, parmesan", prix: "7 000", photo: plat8 },
        ],
    },
    {
        titre: "Desserts et boissons",
        plats: [
            { nom: "Fondant au chocolat, crème vanillée", veg: true, desc: "Servi tiède", prix: "3 500", photo: plat9 },
            { nom: "Tarte fine aux fruits de saison", veg: true, desc: "Pâte croustillante, fruits du marché", prix: "3 000", photo: plat10 },
            { nom: "Salade de fruits frais", veg: true, desc: "Ananas, mangue, papaye, citron vert", prix: "2 500", photo: plat11 },
            { nom: "Jus de gingembre maison", veg: true, desc: "Pressé du jour", prix: "1 500", photo: plat12 },
        ],
    },
];
/* ========================== */

const wa = (txt) =>
    `https://wa.me/${NUMERO_WHATSAPP}${txt ? `?text=${encodeURIComponent(txt)}` : ""}`;

const WhatsAppIcon = ({ className = "w-4 h-4" }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.3 15l-.3-.2-3 .9.9-2.9-.2-.3A8.1 8.1 0 0 1 12.04 3.8zM8.6 7.4c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3l-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.7-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.1.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.5-.6-.5z" />
    </svg>
);

function Plat({ plat }) {
    return (
        <article className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-[#d9e3da] py-6 last:border-b-0 sm:flex-nowrap sm:gap-x-5">
            {/* Photo ronde */}
            <div className="flex h-16 w-16 flex-none items-center justify-center overflow-hidden rounded-full border-2 border-[#fbfaf3] bg-gradient-to-br from-[#e4efe3] to-[#c9ddc9] ring-1 ring-[#e3d3a8] sm:h-20 sm:w-20">
                {plat.photo ? (
                    <img src={plat.photo} alt={plat.nom} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                    <span className="text-2xl sm:text-3xl" aria-hidden="true">{plat.icone}</span>
                )}
            </div>

            {/* Nom + description */}
            <div className="min-w-0 flex-1 basis-[calc(100%-5rem)] sm:basis-auto">
                <div className="flex flex-wrap items-center gap-2.5 font-lora text-lg text-[#0f3d2b]">
                    {plat.nom}
                    {plat.veg && (
                        <span className="rounded-full border border-[#e3d3a8] bg-[#f6efdc] px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-widest text-[#0f3d2b]">
                            Végétarien
                        </span>
                    )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5d6b63]">{plat.desc}</p>
            </div>

            {/* Prix + bouton */}
            <div className="flex w-full flex-none items-center justify-between gap-3 pl-20 sm:w-auto sm:flex-col sm:items-end sm:pl-0">
                <div className="font-lora text-base text-[#0f3d2b]">{plat.prix} FCFA</div>
                <a
                    href={wa(`Bonjour, je souhaite commander : ${plat.nom} (${plat.prix} FCFA)`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#d9e3da] bg-[#fbfaf3] px-5 py-2.5 text-sm font-semibold text-[#0f3d2b] transition-colors duration-300 hover:border-[#0b5236] hover:bg-[#0b5236] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5236]"
                >
                    <WhatsAppIcon />
                    Commander
                </a>
            </div>
        </article>
    );
}

export default function Menu() {
    return (
        <div className="min-h-screen bg-[#fbfaf3] font-sans text-[#0f3d2b] antialiased scroll-smooth">
            {/* Polices (Lora + Inter) */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500&family=Inter:wght@400;500;600&display=swap');
        .font-lora{font-family:'Lora',Georgia,serif}
        .font-sans{font-family:'Inter',system-ui,sans-serif}
      `}</style>



            {/* Titre */}
            <section id="carte" className="mx-auto max-w-3xl scroll-mt-24 px-6 pb-9 pt-20 text-center">
                <div className="text-[11px] font-medium tracking-[0.25em] text-[#b8935a]">LA CARTE</div>
                <h1 className="my-4 font-lora text-4xl font-normal tracking-tight sm:text-5xl">Ce que nous servons</h1>
                <p className="mx-auto max-w-md text-base leading-relaxed text-[#5d6b63]">
                    Cuisine française, internationale et européenne. Prix en francs CFA, service compris.
                </p>
                <div className="mx-auto mt-11 h-px w-24 bg-gradient-to-r from-transparent via-[#5d6b63] to-transparent" />
            </section>

            {/* Carte */}
            <main className="mx-auto max-w-3xl px-6 pb-32">
                {CARTE.map((cat) => (
                    <section key={cat.titre} className="mt-14">
                        <h2 className="mb-2 flex items-center gap-6 font-lora text-2xl font-normal">
                            {cat.titre}
                            <span className="h-px flex-1 bg-[#d9e3da]" />
                        </h2>
                        {cat.plats.map((plat) => (
                            <Plat key={plat.nom} plat={plat} />
                        ))}
                    </section>
                ))}
            </main>


        </div>
    );
}
