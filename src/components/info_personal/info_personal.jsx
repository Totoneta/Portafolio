import { Link } from 'react-router-dom'
import '../../styles/components/info_personal/info_personal.css'

export function InfoPersonal() {

    return (
        <section className="sobremicontainer">
            <div className="sobremifotocontainer">
                <img src="./imgs/yo.webp" alt="Tomás Godoy" />
            </div>


            <div className="sobremitextocontainer">
                <h1>Tomás Godoy</h1>
                <span className='disponibledesc'>Disponible para trabajar</span>
                <p>Correo electrónico: <strong>totogodoydev@hotmail.com</strong></p>
                <p>Tel : <strong>+54 9 341 2006991</strong> </p>
                <p>Lugar de residencia: <img src="./imgs/argentina-flag.webp" alt="Argentina" /><strong>Argentina, Santa Fe, Rosario</strong> </p>
                <div className="redes">
                    <Link target='_blank' to='https://www.linkedin.com/in/tom%C3%A1s-godoy-830b912b1/'>
                        <img src="./svg/linkedin.png" alt="Linkedin" />
                    </Link>
                    <Link target='_blank' to='https://github.com/Totoneta'>
                        <img src="./svg/github.png" alt="GitHub" />
                    </Link>
                </div>
            </div>
        </section>
    )
}