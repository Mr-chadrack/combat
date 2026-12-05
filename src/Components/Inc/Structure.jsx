import {
  BsShieldCheck,
  BsBullseye,
  BsBook,
  BsHeart,
  BsMortarboard,
  BsSend,
} from "react-icons/bs";
import bibOuverte from "../../image/bibOuverte.jpg";
import Aprops from "../Page/Aprops";
import Article from "../Page/Article";
import Contact from "../Page/Contact";


const leftItems = [

  {
    icon: BsBullseye,
    title: "Nos missions",
    text: [
      "Édification spirituelle : fortifier les croyants par des enseignements bibliques.",
      "Prière et intercession : accompagner ceux qui traversent des épreuves.",
      "Évangélisation : annoncer Jésus-Christ et le salut.",
      "Encouragement : aider chacun à avancer dans la foi malgré les difficultés.",
      "Partage de témoignages : mettre en lumière les œuvres de restauration de Dieu.",
    ],
    link: "/Aprops",
  },
  {
    icon: BsBook,
    title: "Nos articles",
    text: "Retrouvez des enseignements bibliques, des exhortations et des réflexions pour nourrir votre foi et grandir spirituellement.",
     link: "/Article",
  },
];

const rightItems = [
  {
    icon: BsHeart,
    title: "Soutenir l'œuvre",
    text: [
      "Soutien spirituel : porter le Bon Combat TV dans vos prières",
      "Encouragement : nous fortifier afin de maintenir l'équipe dans sa mission.",
      "Soutien financier : apporter vos contributions volontaires.",
      "Promotion et partage : faire connaître le Bon Combat TV autour de vous.",
      "Engagement dans la vision : devenir un partenaire de cette œuvre.",
    ],
  },

  {
    icon: BsSend,
    title: "Envoyer mon combat",
    text: "Ne traversez pas vos épreuves seul. Confiez-nous votre requête de prière et avançons ensemble dans la foi.",
    link: "/Contact",
  },
];

function ServiceItem({ icon: Icon, title, text, link = "#" }) {
  return (
    <div className="d-flex align-items-start gap-3 mb-5">
      <Icon size={30} className="cimp flex-shrink-0" />
      <div>
        <h6 className="fw-bold  mb-2" style={{ color: '#15336b' }}>
          {title}
        </h6>
        {Array.isArray(text) ? (
          <ol className="text-secondary mb-3 ps-3">
            {text.map((mission, i) => (
              <li key={i}>{mission}</li>
            ))}
          </ol>
        ) : (
          <p className="text-secondary mb-3">{text}</p>
        )}

        <a href={link} className="btn btn-link btn-sm px-3">
          En savoir plus
        </a>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className="py-5">
      <div className="container">
        {/* Titre */}


        <div className="row align-items-start">
          {/* Colonne gauche */}
          <div className="col-lg-4 text-upercase ">
            {leftItems.map((item) => (
              <ServiceItem key={item.title} {...item} />
            ))}
          </div>

          {/* Image centrale (cachée sur mobile) */}
          <div className="col-lg-4 d-none d-lg-block text-center align-self-center">
            <img
              src={bibOuverte}
              alt="Illustration"
              className="rounded-circle border border-4"
              style={{
                width: "300px",
                height: "300px",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Colonne droite */}
          <div className="col-lg-4">
            {rightItems.map((item) => (
              <ServiceItem key={item.title} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}