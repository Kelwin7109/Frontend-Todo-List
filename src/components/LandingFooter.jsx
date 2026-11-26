import {Link} from "react-router-dom";
import styles from '../styles/components/LandingFooter.module.css'
function LandingFooter() {
    return (
        <footer className={styles.footer}>
            <span className={styles.marca}>Todo-List</span>
            <nav className={styles.nav}>

                <Link to="/" className={styles.link}>Inicio</Link>
                <Link to="/About" className={styles.link}>Sobre</Link>
                <Link to="/register" className={styles.link}>Cadastro</Link>
                <Link to="/login" className={styles.link}>Login</Link> 

            </nav>
             <p className={styles.copyright}>
                    desenvolvimento por Kelwin - projeto de estudo do SENAC TEC
                </p>

        </footer>


    
    )}export {LandingFooter}