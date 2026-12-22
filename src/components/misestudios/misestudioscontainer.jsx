import '../../styles/components/misestudios/misestudioscontainer.css'
import { estudiosfinalizados } from './../../data/estudios'
import MisEstudiosTarjeta from './misestudiostarjeta/misestudiostarjeta'

export default function MisEstudiosContainer() {
    return (
        <section id='estudios' className="misestudioscontainer" aria-labelledby="titulo-estudios">
            <div className="misestudioscontainer__header">
                <h3 id="titulo-estudios">Estudios Completados/En curso</h3>
                <span className="misestudioscontainer__count">
                    {estudiosfinalizados.length}
                </span>
            </div>

            <div className="estudios-grid">
                {estudiosfinalizados.map((e) => (
                    <MisEstudiosTarjeta
                        key={e.id}
                        titulo={e.titulo}
                        institucion={e.institucion}
                        fecha={e.fecha}
                        nivel={e.nivel}
                    />
                ))}
            </div>
        </section>
    )
}
