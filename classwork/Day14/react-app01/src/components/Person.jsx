import SanketImg from '../assets/sanket.jpg'
import Course from './Course'

export default function Person() {
    const name = "Sanket Matsagar"
    const age = 20
    const addr = "Chh. Sambhajinagar"
    return <div>
        <div>
            <img src={SanketImg} width={120}/>
            <h4>{name.toUpperCase()}</h4>
            Age: {age + 1}<br/>
            Address: {addr}
            <hr/>
            <Course title="Python Web Development" duration={90} fees={8000.0}/>
            <Course title="React JS" duration={40} fees={5000.0}/>
            <Course title="MySQL" duration={30} fees={4000.0}/>
            <Course title="FastAPI" duration={50} fees={6000.0}/>
        </div>
    </div>
}

