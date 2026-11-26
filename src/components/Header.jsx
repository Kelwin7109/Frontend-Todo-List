import { Link, useLocation } from "react-router-dom";
import styles from  '../styles/components/Header.module.css'

function Header() {
    const {pathname} = useLocation()
    return (
        <header className={styles.header}>
            <Link to="/" className={styles.marca}>Tudo List</Link>
            <nav className={styles.nav} aria-label='Navegação principal'>
                <Link to="/" className={styles.link}>Inicio</Link>
                <Link to="/About" className={styles.link}>Sobre</Link>
                {pathname === '/' ? (
                    <Link to="/login" className={styles.entrar} >Login</Link>
                 ) :null}
            </nav>
        </header>


 )

} export {Header}