import React, { useState } from "react";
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
import Accueil from "./Accueil.jpeg";
import Salon from "./Salon.jpeg";
import terrasse from "./terrasse.jpeg";
import restaurant from "./restaurant.jpeg";
import jardin from "./jardin.jpeg";

/* ===== À MODIFIER ICI ===== */
const RESTAURANT = {
    nom: "Le Jardin des Saveurs",
    ville: "Brazzaville",
    slogan: "Une cuisine généreuse, servie au milieu des plantes.",
    numeroWhatsApp: "242064268862", // format international, sans + ni espaces
    adresse: "Avenue de la Paix, Brazzaville",
    horaires: [
        { jours: "Lundi – Vendredi", heures: "11h30 – 22h00" },
        { jours: "Samedi – Dimanche", heures: "11h00 – 23h00" },
    ],
    paiements: ["Espèces", "MTN Mobile Money", "Airtel Money"],
    messageReservation: "Bonjour, je souhaite réserver une table.",
};

// Photos : importez-les en haut du fichier, ou laissez "" pour afficher un cadre vide
const PHOTO_ACCUEIL = Accueil;

const PHOTOS_LIEU = [
    { src: Salon, legende: "Le salon" },
    { src: terrasse, legende: "La terrasse" },
    { src: jardin, legende: "Le jardin" },
    { src: restaurant, legende: "Le restaurant" },
];

const CARTE = [
    {
        titre: "Entrées",
        plats: [
            { nom: "Salade de chèvre chaud", veg: true, desc: "Mesclun, chèvre gratiné, noix, vinaigrette au miel", prix: "4 500", photo: plat1 },
            { nom: "Velouté de courge au gingembre", veg: true, desc: "Courge rôtie, crème légère, huile de sésame", prix: "3 500", photo: plat2 },
            { nom: "Crevettes sautées à l’ail", veg: false, desc: "Crevettes fraîches, ail, persil, citron vert", prix: "6 500", photo: plat3 },
            { nom: "Bruschetta tomates et basilic", veg: true, desc: "Pain grillé, tomates fraîches, basilic, huile d’olive", prix: "3 000", photo: plat4 },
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
        titre: "Desserts",
        plats: [
            { nom: "Fondant au chocolat, crème vanillée", veg: true, desc: "Servi tiède", prix: "3 500", photo: plat9 },
            { nom: "Tarte fine aux fruits de saison", veg: true, desc: "Pâte croustillante, fruits du marché", prix: "3 000", photo: plat10 },
            { nom: "Salade de fruits frais", veg: true, desc: "Ananas, mangue, papaye, citron vert", prix: "2 500", photo: plat11 },
        ],
    },
    {
        titre: "Boissons",
        plats: [
            { nom: "Jus de gingembre maison", veg: true, desc: "Pressé du jour", prix: "1 500", photo: plat12 },
            // Ajoutez les autres boissons ici, sur le même modèle
        ],
    },
];
/* ========================== */

const wa = (txt) => `https://wa.me/${RESTAURANT.numeroWhatsApp}?text=${encodeURIComponent(txt)}`;
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5236]";

const WhatsAppIcon = ({ className = "w-4 h-4" }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.3 15l-.3-.2-3 .9.9-2.9-.2-.3A8.1 8.1 0 0 1 12.04 3.8zM8.6 7.4c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3l-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.7-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.1.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.5-.6-.5z" />
    </svg>
);

// Lien WhatsApp unique, réutilisé pour la réservation, les plats et le bouton flottant
function LienWA({ message, className = "", children, ...rest }) {
    return (
        <a
            href={wa(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-300 ${FOCUS} ${className}`}
            {...rest}
        >
            {children}
        </a>
    );
}

// priorite = true : image visible dès l'arrivée, chargée tout de suite (pas de lazy)
function Photo({ src, alt, className = "", priorite = false }) {
    if (src) {
        return <img src={src} alt={alt} loading={priorite ? "eager" : "lazy"} className={`object-cover ${className}`} />;
    }
    return (
        <div
            role="img"
            aria-label={`Emplacement photo : ${alt}`}
            className={`flex items-center justify-center border border-dashed border-[#0f3d2b]/40 bg-[#e4efe3] px-3 text-center text-sm text-[#0f3d2b]/70 ${className}`}
        >
            Ajoutez votre photo : {alt}
        </div>
    );
}

function Plat({ plat }) {
    return (
        <article className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-[#d9e3da] py-6 last:border-b-0 sm:flex-nowrap sm:gap-x-5">
            <div className="h-16 w-16 flex-none overflow-hidden rounded-full bg-gradient-to-br from-[#e4efe3] to-[#c9ddc9] ring-1 ring-[#e3d3a8] sm:h-20 sm:w-20">
                {plat.photo && <img src={plat.photo} alt={plat.nom} loading="lazy" className="h-full w-full object-cover" />}
            </div>

            <div className="min-w-0 flex-1 basis-[calc(100%-5rem)] sm:basis-auto">
                <div className="flex flex-wrap items-center gap-2.5 font-lora text-lg text-[#0f3d2b]">
                    {plat.nom}
                    {plat.veg && (
                        <span className="rounded-full border border-[#e3d3a8] bg-[#f6efdc] px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-widest">
                            Végétarien
                        </span>
                    )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5d6b63]">{plat.desc}</p>
            </div>

            <div className="flex w-full flex-none items-center justify-between gap-3 pl-20 sm:w-auto sm:flex-col sm:items-end sm:pl-0">
                <div className="whitespace-nowrap font-lora text-base">{plat.prix} FCFA</div>
                <LienWA
                    message={`Bonjour, je souhaite commander : ${plat.nom} (${plat.prix} FCFA)`}
                    className="border border-[#d9e3da] bg-[#fbfaf3] px-5 py-2.5 text-sm hover:border-[#0b5236] hover:bg-[#0b5236] hover:text-white"
                >
                    <WhatsAppIcon />
                    Commander
                </LienWA>
            </div>
        </article>
    );
}

export default function Complete() {
    const [active, setActive] = useState(CARTE[0].titre);
    const categorie = CARTE.find((c) => c.titre === active);

    // Identifiants sans espaces ni accents pour relier onglets et panneau
    const idOnglet = (titre) => `onglet-${titre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`;

    return (
        <div className="min-h-screen bg-[#fbfaf3] font-sans text-[#0f3d2b] antialiased">
            {/* Polices (Lora + Inter), une seule fois pour tout le site */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600&family=Inter:wght@400;500;600&display=swap');
        .font-lora{font-family:'Lora',Georgia,serif}
        .font-sans{font-family:'Inter',system-ui,sans-serif}
        html{scroll-behavior:smooth}
        @media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}}
      `}</style>



            <main id="haut">


                {/* La carte */}
                <section id="carte" className="scroll-mt-20 bg-white py-16">
                    <div className="mx-auto max-w-3xl px-6">
                        <h2 className="font-lora text-3xl sm:text-4xl">La carte</h2>
                        <p className="mt-2 text-[#5d6b63]">
                            Cuisine française, internationale et européenne. Prix en francs CFA, service compris.
                        </p>

                        {/* Boutons de catégories */}
                        <div role="tablist" aria-label="Catégories de la carte" className="mt-8 flex flex-wrap gap-2">
                            {CARTE.map((cat) => {
                                const actif = cat.titre === active;
                                return (
                                    <button
                                        key={cat.titre}
                                        id={idOnglet(cat.titre)}
                                        type="button"
                                        role="tab"
                                        aria-selected={actif}
                                        aria-controls="panneau-carte"
                                        tabIndex={actif ? 0 : -1}
                                        onClick={() => setActive(cat.titre)}
                                        onKeyDown={(e) => {
                                            // Flèches gauche / droite pour passer d'un onglet à l'autre
                                            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                                            e.preventDefault();
                                            const i = CARTE.findIndex((c) => c.titre === cat.titre);
                                            const pas = e.key === "ArrowRight" ? 1 : -1;
                                            const suivant = CARTE[(i + pas + CARTE.length) % CARTE.length];
                                            setActive(suivant.titre);
                                            document.getElementById(idOnglet(suivant.titre))?.focus();
                                        }}
                                        className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors duration-300 ${FOCUS} ${actif
                                            ? "border-[#0f3d2b] bg-[#0f3d2b] text-white"
                                            : "border-[#d9e3da] bg-[#fbfaf3] hover:border-[#0b5236]"
                                            }`}
                                    >
                                        {cat.titre}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Plats de la catégorie choisie */}
                        <div id="panneau-carte" role="tabpanel" aria-labelledby={idOnglet(active)} className="mt-6">
                            {categorie.plats.map((plat) => (
                                <Plat key={plat.nom} plat={plat} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Le lieu : uniquement des photos du cadre */}
                <section id="lieu" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
                    <h2 className="font-lora text-3xl sm:text-4xl">Le lieu</h2>
                    <p className="mt-2 max-w-xl text-[#5d6b63]">Un cadre calme et verdoyant, pensé pour prendre son temps.</p>
                    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
                        {PHOTOS_LIEU.map((p) => (
                            <figure key={p.legende}>
                                <Photo src={p.src} alt={p.legende} className="aspect-[3/4] w-full rounded-2xl" />
                                <figcaption className="mt-2 text-sm text-[#5d6b63]">{p.legende}</figcaption>
                            </figure>
                        ))}
                    </div>
                </section>

                {/* Infos pratiques */}
                <section id="infos" className="scroll-mt-20 bg-[#0f3d2b] py-16 text-[#fbfaf3]">
                    <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
                        <h2 className="font-lora text-3xl sm:text-4xl md:col-span-3">Infos pratiques</h2>

                        <div>
                            <h3 className="font-lora text-xl text-[#e3d3a8]">Horaires</h3>
                            <ul className="mt-3 space-y-2">
                                {RESTAURANT.horaires.map((h) => (
                                    <li key={h.jours}>
                                        <span className="block text-sm opacity-75">{h.jours}</span>
                                        <span className="font-semibold">{h.heures}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-lora text-xl text-[#e3d3a8]">Adresse</h3>
                            <p className="mt-3">{RESTAURANT.adresse}</p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(RESTAURANT.adresse)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`mt-3 inline-block text-sm underline underline-offset-4 hover:text-[#e3d3a8] ${FOCUS}`}
                            >
                                Ouvrir dans Google Maps
                            </a>
                        </div>

                        <div>
                            <h3 className="font-lora text-xl text-[#e3d3a8]">Paiement</h3>
                            <ul className="mt-3 space-y-1">
                                {RESTAURANT.paiements.map((m) => (
                                    <li key={m}>{m}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="px-5 pb-24 pt-8 text-center text-sm text-[#5d6b63] sm:pb-8">
                © {new Date().getFullYear()} {RESTAURANT.nom}, {RESTAURANT.ville}
            </footer>

            <LienWA
                message={RESTAURANT.messageReservation}
                aria-label="Réserver une table sur WhatsApp"
                className="fixed bottom-5 right-5 z-20 h-16 bg-[#0f3d2b] px-6 text-base text-white shadow-lg hover:bg-[#0b5236]"
            >
                <WhatsAppIcon className="h-6 w-6" />
                Réserver
            </LienWA>
        </div>
    );
}