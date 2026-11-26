import { Card } from './Card';
import styles from '../styles/components/LandingFeatures.module.css'
const FUNCIONALIDADES = [
    {
        title: 'Gerencie suas tarefas',
        description: 'Crie, edite e conclua suas tarefas com poucos cliques.'
    },

    {
        title: 'Priorize e prazos',
        description: 'Organize suas tarefas por criterios e datas.'
    },

    {
        title: 'Busque por filtros',
        description: 'Acompanhe de perto a evolução de suas tarefas.'
    },

    {
        title: 'Analytics  produtividade',
        description: 'Acompanhe quantas tarefas você concluiu, sua taxa de conclusão.'
    }
];

function LandingFeatures() {
    return (
        <section id="funcionalidades" className={styles.LandingSection}>
            <h2 className={styles.title}>
                Tudo que vc precisa para manter o seu ritmo organizado

            </h2>
            <div className={styles.LandingGrade}>

                {FUNCIONALIDADES.map(({ title, description }) => {
                    return (
                        <Card key={title} className={styles.item}>
                            <h2 className={styles.itemTitle}>{title}</h2>
                            <p className={styles.itemDescription}>{description}</p>
                        </Card>
                    )
            
            
        })}

           </div>
        </section>    
    ) 
} export {LandingFeatures};