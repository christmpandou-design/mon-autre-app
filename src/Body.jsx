import { useState } from "react";

/* ============================================================
   1. MODIFIEZ ICI : toutes les informations du restaurant
   ============================================================ */
const RESTAURANT = {
    nom: "Le Jardin des Saveurs",
    ville: "Brazzaville",
    slogan: "Une cuisine généreuse, servie au milieu des plantes.",
    telephone: "242060000000", // format international, sans + ni espaces
    adresse: "Avenue de la Paix, Brazzaville",
    horaires: [
        { jours: "Lundi – Vendredi", heures: "11h30 – 22h00" },
        { jours: "Samedi – Dimanche", heures: "11h00 – 23h00" },
    ],
    paiements: ["Espèces", "MTN Mobile Money", "Airtel Money"],
    messageWhatsApp: "Bonjour, je souhaite réserver une table.",
};

/* Photos : collez le chemin de votre image (ex : "/photos/salle.jpg")
   ou un lien. Laissez "" pour afficher un cadre vide. */
const PHOTO_HERO = "";

/* Section « Le lieu » : uniquement des photos du cadre (salle, terrasse, jardin…) */
const PHOTOS_LIEU = [
    { src: "", legende: "La salle" },
    { src: "", legende: "La terrasse" },
    { src: "", legende: "Le jardin" },
    { src: "", legende: "Le comptoir" },
];

/* Section « La carte » : prix en FCFA */
const CARTE = [
    {
        categorie: "Entrées",
        plats: [
            { nom: "Salade du jardin", desc: "Légumes frais, avocat, vinaigrette citronnée", prix: 3500, photo: "" },
            { nom: "Beignets de crevettes", desc: "Sauce pimentée maison", prix: 4500, photo: "" },
        ],
    },
    {
        categorie: "Plats",
        plats: [
            { nom: "Poulet braisé", desc: "Pommes de terre rôties, sauce moutarde", prix: 8000, photo: "" },
            { nom: "Poisson capitaine grillé", desc: "Bananes plantains, sauce tomate", prix: 9500, photo: "" },
            { nom: "Curry de légumes", desc: "Riz parfumé, coriandre fraîche", prix: 6500, photo: "" },
        ],
    },
    {
        categorie: "Desserts",
        plats: [
            { nom: "Fondant au chocolat", desc: "Crème fouettée et fruits rouges", prix: 3500, photo: "" },
            { nom: "Salade de fruits", desc: "Fruits de saison", prix: 2500, photo: "" },
        ],
    },
];

/* ============================================================
   2. Composants (pas besoin de modifier en dessous)
   ============================================================ */
const fcfa = (n) => n.toLocaleString("fr-FR").replace(/\u202f/g, " ") + " FCFA";
const lienWhatsApp = `https://wa.me/${RESTAURANT.telephone}?text=${encodeURIComponent(
    RESTAURANT.messageWhatsApp
)}`;

function Photo({ src, alt, className = "" }) {
    if (src) {
        return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
    }
    return (
        <div
            role="img"
            aria-label={`Emplacement photo : ${alt}`}
            className={`flex items-center justify-center border border-dashed border-[#1f4d3a]/40 bg-[#e9efe6] px-3 text-center text-sm text-[#1f4d3a]/70 ${className}`}
        >
            Ajoutez votre photo : {alt}
        </div>
    );
}

function Titre({ children, id }) {
    return (
        <h2 id={id} className="font-serif text-3xl text-[#12372a] sm:text-4xl">
            {children}
        </h2>
    );
}

function BoutonWhatsApp({ className = "" }) {
    return (
        <a
            href={lienWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center rounded-full bg-[#12372a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1f4d3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8893b] focus-visible:ring-offset-2 ${className}`}
        >
            WhatsApp
        </a>
    );
}

export default function Body() {
    const [categorieActive, setCategorieActive] = useState(CARTE[0].categorie);
    const categorie = CARTE.find((c) => c.categorie === categorieActive);

    return (
        <div className="min-h-screen bg-[#f7f5ee] text-[#2b2f2c]" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600&family=DM+Sans:wght@400;500;600&display=swap');
        .font-serif { font-family: 'Lora', Georgia, serif; }
        html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
      `}</style>

            {/* En-tête */}
            <header className="sticky top-0 z-20 border-b border-[#12372a]/10 bg-[#f7f5ee]/95 backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
                    <a href="#haut" className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b8893b] font-serif text-[#12372a]">
                            {RESTAURANT.nom.split(" ").pop()[0]}
                        </span>
                        <span className="leading-tight">
                            <span className="block font-serif text-lg text-[#12372a]">{RESTAURANT.nom}</span>
                            <span className="block text-xs text-[#12372a]/60">{RESTAURANT.ville}</span>
                        </span>
                    </a>
                    <nav className="flex items-center gap-6 text-sm">
                        <a href="#carte" className="hidden hover:text-[#12372a] sm:inline">La carte</a>
                        <a href="#lieu" className="hidden hover:text-[#12372a] sm:inline">Le lieu</a>
                        <a href="#infos" className="hidden hover:text-[#12372a] sm:inline">Infos pratiques</a>
                        <BoutonWhatsApp />
                    </nav>
                </div>
            </header>

            <main id="haut">
                {/* Accueil */}
                <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
                    <div>
                        <h1 className="font-serif text-4xl leading-tight text-[#12372a] sm:text-5xl">
                            {RESTAURANT.slogan}
                        </h1>
                        <p className="mt-5 max-w-md text-lg text-[#2b2f2c]/80">
                            Venez déjeuner, dîner ou fêter un moment avec vos proches à {RESTAURANT.ville}.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href={lienWhatsApp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full bg-[#12372a] px-6 py-3 font-semibold text-white hover:bg-[#1f4d3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8893b] focus-visible:ring-offset-2"
                            >
                                Réserver une table
                            </a>
                            <a
                                href="#carte"
                                className="rounded-full border border-[#12372a]/30 px-6 py-3 font-semibold text-[#12372a] hover:bg-[#12372a]/5"
                            >
                                Voir la carte
                            </a>
                        </div>
                    </div>
                    <Photo src={PHOTO_HERO} alt="photo d'accueil du restaurant" className="h-72 w-full rounded-2xl sm:h-96" />
                </section>

                {/* La carte */}
                <section id="carte" aria-labelledby="t-carte" className="bg-white py-16">
                    <div className="mx-auto max-w-4xl px-5">
                        <Titre id="t-carte">La carte</Titre>
                        <p className="mt-2 text-[#2b2f2c]/70">Prix en francs CFA. Les plats peuvent changer selon les arrivages.</p>

                        <div role="tablist" aria-label="Catégories" className="mt-8 flex flex-wrap gap-2">
                            {CARTE.map((c) => {
                                const actif = c.categorie === categorieActive;
                                return (
                                    <button
                                        key={c.categorie}
                                        role="tab"
                                        aria-selected={actif}
                                        onClick={() => setCategorieActive(c.categorie)}
                                        className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8893b] ${actif ? "bg-[#12372a] text-white" : "border border-[#12372a]/25 text-[#12372a] hover:bg-[#12372a]/5"
                                            }`}
                                    >
                                        {c.categorie}
                                    </button>
                                );
                            })}
                        </div>

                        <ul className="mt-8 divide-y divide-[#12372a]/10">
                            {categorie.plats.map((p) => (
                                <li key={p.nom} className="flex items-center gap-4 py-5">
                                    <Photo src={p.photo} alt={p.nom} className="h-20 w-20 shrink-0 rounded-xl text-[10px] leading-tight" />
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-serif text-xl text-[#12372a]">{p.nom}</h3>
                                        <p className="text-sm text-[#2b2f2c]/70">{p.desc}</p>
                                    </div>
                                    <p className="shrink-0 font-semibold text-[#8a6320]">{fcfa(p.prix)}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Le lieu : photos du cadre uniquement */}
                <section id="lieu" aria-labelledby="t-lieu" className="mx-auto max-w-6xl px-5 py-16">
                    <Titre id="t-lieu">Le lieu</Titre>
                    <p className="mt-2 max-w-xl text-[#2b2f2c]/70">
                        Un cadre calme et verdoyant, pensé pour prendre son temps.
                    </p>
                    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
                        {PHOTOS_LIEU.map((p) => (
                            <figure key={p.legende}>
                                <Photo src={p.src} alt={p.legende} className="aspect-[3/4] w-full rounded-2xl" />
                                <figcaption className="mt-2 text-sm text-[#2b2f2c]/70">{p.legende}</figcaption>
                            </figure>
                        ))}
                    </div>
                </section>

                {/* Infos pratiques */}
                <section id="infos" aria-labelledby="t-infos" className="bg-[#12372a] py-16 text-[#f7f5ee]">
                    <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
                        <div className="md:col-span-3">
                            <h2 id="t-infos" className="font-serif text-3xl sm:text-4xl">Infos pratiques</h2>
                        </div>

                        <div>
                            <h3 className="font-serif text-xl text-[#e3c98f]">Horaires</h3>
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
                            <h3 className="font-serif text-xl text-[#e3c98f]">Adresse</h3>
                            <p className="mt-3">{RESTAURANT.adresse}</p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(RESTAURANT.adresse)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-[#e3c98f]"
                            >
                                Ouvrir dans Google Maps
                            </a>
                        </div>

                        <div>
                            <h3 className="font-serif text-xl text-[#e3c98f]">Paiement</h3>
                            <ul className="mt-3 space-y-1">
                                {RESTAURANT.paiements.map((m) => (
                                    <li key={m}>{m}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="px-5 py-8 text-center text-sm text-[#2b2f2c]/60">
                © {new Date().getFullYear()} {RESTAURANT.nom}, {RESTAURANT.ville}
            </footer>
        </div>
    );
}
