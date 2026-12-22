import '../../../styles/components/misestudios/misestudiostarjeta/misestudiostarjeta.css'

export default function MisEstudiosTarjeta({ titulo, institucion, fecha, nivel }) {
    return (
        <article className="estudio-card">
            <div className="estudio-card__header">
                <span className={nivel != 'Curso' ? "estudio-card__tag institucion" : "estudio-card__tag"}>{nivel}</span>
                <time className="estudio-card__fecha">{fecha}</time>
            </div>

            <h3 className="estudio-card__titulo">{titulo}</h3>
            <p className="estudio-card__institucion">{institucion}</p>
        </article>
    )
}
