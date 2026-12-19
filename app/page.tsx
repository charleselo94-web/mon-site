export default function Home() {
  const whatsapp = "https://wa.me/2250104390732";

  const services = [
    {
      titre: "Site vitrine",
      texte: "Un site professionnel pour présenter ton entreprise et attirer des clients.",
    },
    {
      titre: "Boutique en ligne",
      texte: "Vends tes produits en ligne avec un site rapide, pensé pour le téléphone.",
    },
    {
      titre: "Gestion mensuelle",
      texte: "Je m'occupe des mises à jour, des prix et des nouveaux produits pour toi.",
    },
  ];

  const projets = ["Boutique de vêtements", "Site de parfums", "Vente de téléphones"];

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <span className="text-lg font-bold">Charlys</span>
        <a
          href={whatsapp}
          className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-black"
        >
          Me contacter
        </a>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-16 md:py-28">
        <p className="mb-3 text-sm uppercase tracking-widest text-amber-400">
          Web designer freelance
        </p>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          Je crée des sites web qui font vendre ton entreprise.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-neutral-300">
          Sites rapides, modernes et parfaits sur téléphone, pour les entrepreneurs de Côte d'Ivoire.
        </p>
        <a
          href={whatsapp}
          className="mt-8 inline-block rounded-full bg-amber-400 px-6 py-3 font-semibold text-black"
        >
          Démarrer mon projet
        </a>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="mb-8 text-2xl font-bold md:text-3xl">Mes services</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.titre} className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
              <h3 className="mb-2 text-xl font-semibold">{s.titre}</h3>
              <p className="text-neutral-300">{s.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="mb-8 text-2xl font-bold md:text-3xl">Mes projets</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {projets.map((p) => (
            <div
              key={p}
              className="flex h-40 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/20 to-neutral-900 p-4 text-center font-semibold"
            >
              {p}
            </div>
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-5xl px-5 py-16 text-center">
        <h2 className="text-2xl font-bold md:text-3xl">Prêt à lancer ton site ?</h2>
        <a
          href={whatsapp}
          className="mt-6 inline-block rounded-full bg-amber-400 px-6 py-3 font-semibold text-black"
        >
          Écris-moi sur WhatsApp
        </a>
        <p className="mt-10 text-sm text-neutral-500">© 2026 Charlys. Tous droits réservés.</p>
      </footer>
    </main>
  );
}