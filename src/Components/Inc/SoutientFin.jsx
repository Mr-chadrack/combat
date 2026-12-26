import React from 'react'
import bbFem from '../../image/bbFem.jpg'
import voltH from '../../image/voltH.jpg'

const SoutientFin = () => {

    const shadow = "0 20px 40px rgba(0, 0, 0, 0.15)";

    return (
        <section style={{ backgroundColor: "#fbfbfb" }} className="py-5">
            <div className="container py-lg-5">
                <div className="row align-items-center g-5">
                    {/* Texte à gauche */}
                    <div className="col-lg-6">
                        <div className="d-flex align-items-center gap-3 mb-3">


                        </div>

                        <h2
                            className="mb-4"
                            style={{
                                fontWeight: 900,
                                fontSize: "clamp(2rem, 4.5vw, 3.6rem)",
                                lineHeight: 1.05,
                            }}
                        >
                            Prêts à nous porté votre soutien ?
                        </h2>

                        <p className="mb-4" style={{ maxWidth: "540px" }}>
                            Devenez un bâtisseur du Royaume : soutenez l évangélisation pour que la
                            lumière de la vérité éclaire chaque nation
                        </p>

                        <a
                            href=""
                            className="btn text-white fw-semibold px-4 py-2"
                            style={{ backgroundColor: "#14457A", borderColor: "#14457A" }}
                        >
                            Nous soutenir
                        </a>
                    </div>

                    {/* Images superposées à droite */}
                    <div className="col-lg-6">
                        <div
                            className="position-relative mx-auto"
                            style={{ maxWidth: "500px", aspectRatio: "550 / 640" }}
                        >
                            {/* Grande image : grand arrondi en haut à gauche */}
                            <img
                                src={bbFem}
                                alt="Notre lieu de rassemblement"
                                className="position-absolute top-0 start-0"
                                style={{
                                    width: "90%",
                                    height: "77%",
                                    objectFit: "cover",
                                    borderRadius: "110px 12px 12px 12px",
                                    boxShadow: shadow,
                                }}
                            />

                            {/* Petite image : grand arrondi en bas à droite */}
                            <img
                                src={voltH}
                                alt="Moment de louange"
                                className="position-absolute bottom-0 end-0"
                                style={{
                                    width: "62%",
                                    height: "54%",
                                    objectFit: "cover",
                                    borderRadius: "12px 12px 90px 12px",
                                    boxShadow: shadow,
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SoutientFin
