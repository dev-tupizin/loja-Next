import styles from './Header.module.css';
import Image from 'next/image';

export default function Header({ title, subtitle, totalProducts }) {
    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <Image src="/images/logo.png" alt="Logo" width={80} height={80}/>
            </div>

            <h1>{title}</h1>

            <p>{subtitle}</p>

            <p className= {styles.total}>Total de Produtos: {totalProducts}</p>
        </header>
    );
}