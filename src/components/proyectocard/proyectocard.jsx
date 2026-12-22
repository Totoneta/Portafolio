import { Link } from 'react-router-dom'
import '../../styles/components/proyectocard/proyectocard.css'
import { proyectos } from '../../data/proyectos'
import {
    tecnologiasbackend,
    tecnologiasfrontend,
    tecnologiasenequipo
} from '../../data/tecnologias'

export default function ProyectoCard() {
    const tecnologias = [
        ...tecnologiasbackend,
        ...tecnologiasfrontend,
        ...tecnologiasenequipo
    ]

    return (
        <section className='proyectocard-container'>
            <h3>Proyectos</h3>
            <p>* Estoy rediseñando el desarrollo de los proyectos, agregando todo lo aprendido durante este año *</p>
            <section className="proyectocardgridcontainer" id="proyectos">
                {proyectos.map((e) => {
                    const urlProyecto = e.enlaceproyecto ?? e.enalceaproyecto

                    return (
                        <article key={e.id} className="proyectocardsubcontainer">
                            <div className="imagenvideocontainer">
                                <img src={e.imgpath} alt={e.titulo} loading="lazy" />
                            </div>

                            <aside className="proyectocards">
                                <div className="proyectocardcontainertexto">
                                    <h3>{e.titulo}</h3>
                                    <p className="proyectocarddescripcion">{e.descripcion}</p>

                                    {urlProyecto ? (
                                        <Link
                                            to={urlProyecto}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="proyecto-cta"
                                        >
                                            Visitar Proyecto
                                        </Link>
                                    ) : <Link
                                        className="proyecto-cta"
                                    >
                                        Visitar Proyecto
                                    </Link>}

                                    <div className="proyectocardcontainerresytec">
                                        <div className="proyectocardcontainerresponsivo">
                                            <div className="proyectocardcontainerresponsivocontainer">
                                                <img src="/svg/desktop.svg" alt="Desktop" title="Desktop" />
                                                {e.responsive && (
                                                    <img
                                                        src="/svg/phoneipad.svg"
                                                        alt="Phone & Ipad"
                                                        title="Phone & Ipad"
                                                    />
                                                )}
                                            </div>
                                        </div>

                                        <div className="proyectocardcontainertecnologias">
                                            {e.tech.map((ele) => {
                                                const tec = tecnologias.find((t) => t.nombre === ele)
                                                if (!tec) return null
                                                return (
                                                    <img
                                                        key={`${e.id}-${tec.id}`}
                                                        src={tec.url}
                                                        alt={tec.nombre}
                                                        title={tec.nombre}
                                                    />
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </article>
                    )
                })}
            </section>
        </section>
    )
}
