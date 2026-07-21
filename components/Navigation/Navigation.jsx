'use client'
import Link from 'next/link'
import styles from './Navigation.module.css'
import { usePathname } from 'next/navigation'

export default function Navigation() {

    const pathname = usePathname()
 return (
   <nav className={styles.nav}>
     <div className="container">
       <Link href="/" className={styles.logo}>
         Mon Portfolio
       </Link>

       <ul className={styles.menu}>
         <li>
           <Link href="/" className={styles.link}>
             Accueil
           </Link>
         </li>
         <li>
           <Link href="/projets"  className={pathname === '/projets' ? `${styles.link} ${styles.active}` : styles.link}>
             Projets
           </Link>
         </li>
         <li>
           <Link href="/a-propos"  className={pathname === '/a-propos' ? `${styles.link} ${styles.active}` : styles.link}>
             À propos
           </Link>
         </li>
         <li>
           <Link href="/contacts"  className={pathname === '/contacts' ? `${styles.link} ${styles.active}` : styles.link}>
             Contact
           </Link>
         </li>
       </ul>
     </div>
   </nav>
 )
}