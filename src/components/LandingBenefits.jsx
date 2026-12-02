import { Card } from './Card'
import { Check } from "lucide-react"
import styles from '../styles/components/LandingBenefit.module.css'
const BENEFIFICIOS = [
    'nunca mais esqueça um prazo importante',
    'foque primeiro no que tem prioridade alta',
    'veja sua produtividade evoluir com dados reais',
    'simples desde o primeiro uso, facil e intuitivo',
    'aumente sua produtividade e foco',
]
function LandingBenefits() {
    return (
        <section className= {styles.section}>

            <Card className={styles.card}>
                <h2 className={styles.title}> Por que usar o todo-list?</h2>
                <ul className={styles.lista}>

                    {BENEFIFICIOS.map((beneficio) => (
                        <li key={beneficio} className={styles.item}>
                            <span className={styles.check} aria-hidden="true">
                                <Check size={14} strokeWidth={3} />
                            </span>
                            {beneficio}
                        </li>

                    ))}

                </ul>
            </Card>

        </section>
    )
} export { LandingBenefits }






