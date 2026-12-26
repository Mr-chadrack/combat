// MaisonDePriere.jsx
import tts from '../../image/tts.png' // ton image détourée (PNG transparent)
import Contact from '../Page/Contact';


export default function MaisonDePriere() {


    const allerAuFormulaire = () => {
        document
            .getElementById("Contact")
            ?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="maison-priere py-5">
            <div className="container">
                <div className="row align-items-center">
                    {/* Texte */}
                    <div className="col-lg-7 mb-5 mb-lg-0">
                        <h2 className="maison-priere__titre fw-bold mb-4">
                            “Ma maison sera appelée une maison de prière{" "}
                            <span className="maison-priere__accent">
                                pour tous les peuples.” — Esaïe 56:7
                            </span>
                        </h2>

                        <p className="text-secondary mb-4 maison-priere__texte">
                            Vous avez besoin d'aide dans un domaine précis de votre vie ?
                            Nous prierons pour vous et laisserons Dieu agir et nous nous
                            attendons à ce que vous expérimentiez son aide. Nous vous
                            invitons à remplir le formulaire ci-dessous en décrivant de
                            manière la plus claire possible votre requête. Votre demande
                            sera transmise de manière anonyme à nos équipes de prière.
                        </p>

                     
                        <button onClick={allerAuFormulaire} className="btn btn-primary-bc px-4 py-2">
                            Demander la prière
                        </button>
                    </div>

                    {/* Image avec formes décoratives */}
                    <div className="col-lg-5 text-center">
                        <div className="maison-priere__visuel">
                            <span className="forme forme-rouge"></span>
                            <span className="forme forme-demi-cercle"></span>
                            <span className="forme forme-lignes"></span>
                            <span className="forme forme-vagues"></span>
                            <img
                                src={tts}
                                alt="Prière"
                                className="maison-priere__img"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}