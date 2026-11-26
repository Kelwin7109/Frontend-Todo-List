import { Modal } from './Modal'
import styles from '../styles/components/TermosDeUsoModal.module.css'

function TermosDeUsoModal ({ open, onClose }) {
    return (
        <Modal open={open} onClose={onClose} title="Termos De Uso">
            <div className={styles.conteudo}>
                <section>
                    <h4 className={styles.secao}>1. O que é o ToDo List</h4>
                    <p>
                        O ToDo List é uma aplicação de organização de tarefas, criada como projeto  de estudo do curso desenvolvedor Full Strack (SENAC). Ao criar uma conta, você concorda com estes termos. 
                    </p>
                </section>
                <section>
                    <h4 className={styles.secao}>2. Dados que pedimos</h4>
                    <ul className={styles.lista}>
                        <li>Dados de cadastro: nome, e-mail e senha</li>
                        <li>Dados de uso: as tarefas que você criar ( titulo, prioridade, prazo e status)</li>
                    </ul>
                </section>
                <section>
                    <h4 className={styles.secao}>3. pra que usamos</h4>
                    <p>Só pra você acessar sua propria conta e ver suas própias tarefas - nada além disso</p>
                </section>
                <section>
                    <h4 className={styles.secao}></h4>
                    <p>
                        Você pode excluir suas tarefas a qualaquer momento pelo próprio app, ou apagar tudo de uma vez limpando os dados do site nas confiogurações do navegador.  
                    </p>
                </section>
                <p className={styles.aviso}>
                    projeto didático (SENAC - Desonvolvedor Full Strack.) Nenhum dado é enviado a servidores reais; tudo é simulado e armazenado só no seu navegador
                </p>
            </div>

        </Modal>
    )
} export { TermosDeUsoModal}