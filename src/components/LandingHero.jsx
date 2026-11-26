import { Link } from "react-router-dom";
import styles from '../styles/components/LandingHero.module.css'
import ButtonStyles from '../styles/components/Button.module.css'

function LandingHero() {
    return (

        <section className={styles.hero}>

            <span className={styles.badge}>Grátis, sem pagar nada</span>
            <h1 className={styles.title}>Organize suas tarefas e visualize sua produtividade</h1>
            <p className={styles.subtitle}>Crie, priorize e acompanhe suas tarefas num so lugar e enxergue, com dados de verdade, como sua rotina evolui</p>

            <div className={styles.CTA}>
                <Link to="/register" className={
                    `${ButtonStyles.button}
                     ${ButtonStyles.primary}
                     ${ButtonStyles.lg}`}>Comece agora</Link>

                <a href="#funcionalidades" className=
                   {`${ButtonStyles.button}
                     ${ButtonStyles.secondary}
                     ${ButtonStyles.lg}`}>Veja como</a>
            </div>

        </section>
    )
} export { LandingHero }