import React from 'react'


const CardFormation = () => {
   
    return (

        <section className='Card-formation py-5' >
            <div className="container ">


                <h2
                    className="fw-bolder display-4 mb-4"
                    style={{ lineHeight: 1.05, letterSpacing: "-0.5px" }}
                >
                    Voulez-vous savoir plus
                    <br />
                    sur nos formations ?'
                </h2>

                <p className="text-white mb-4">
                    le bon combat est une plateforme chrétienne née d une volonté
                    d annoncer jésus-christ  de transmettre la parole de Dieu et
                    d encourager chacun à faire face aux combats de la vie avec foi.
                </p>

                <a
                    href="#"
                    className="btn text-white fw-semibold px-4 py-2"
                    style={{ backgroundColor: "#14457A" }}
                >
                    En savoir plus
                </a>

              

            </div>
        </section>

    )
}

export default CardFormation
