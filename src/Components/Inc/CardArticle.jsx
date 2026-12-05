import React from 'react'

const CardArticle = ({ titre, contenu }) => {
    return (
        <article className="card shadow-sm mb-4">
            <div className="card-body">
                <h3 className="card-title h5 fw-bold mb-3">{titre}</h3>
                <p className="card-text text-secondary" style={{ whiteSpace: "pre-line" }}>
                    {contenu}
                </p>
            </div>
        </article>
    )
}

export default CardArticle
