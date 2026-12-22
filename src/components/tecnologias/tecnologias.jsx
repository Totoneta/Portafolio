import '../../styles/components/tecnologias/tecnologias.css'
import {
    tecnologiasbackend,
    tecnologiasfrontend,
    tecnologiasenequipo
} from './../../data/tecnologias.js'

const grupos = [
    { titulo: 'Front-End', items: tecnologiasfrontend, destacada: true },
    { titulo: 'Back-End', items: tecnologiasbackend, destacada: false },
    { titulo: 'Control de versiones', items: tecnologiasenequipo, destacada: false }
]

export function Tecnologias() {
    return (
        <section id="tecnologias" className="sobremitecnologiascontainer" aria-label="Tecnologías">
            <h3>Tecnologías</h3>
            <div className="sobremitecnologiassubcontainer">
                {grupos.map((grupo) => (
                    <article
                        key={grupo.titulo}
                        className={`sobremitecnologiacontainercard ${grupo.destacada ? 'sobremitecnologiacontainercard--featured' : ''
                            }`}
                    >
                        <h3>{grupo.titulo}</h3>

                        <ul className="sobremitecnologias-lista">
                            {grupo.items.map((e) => (
                                <li key={e.id} className="sobremitecnologia" title={e.nombre}>
                                    <img src={e.url} alt={e.nombre} loading="lazy" />
                                    <span>{e.nombre}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    )
}
