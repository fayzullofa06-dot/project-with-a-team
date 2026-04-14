import React from 'react'
import styles from "./Header.module.css"
import { Link } from 'react-router-dom'

function Header() {
  return (
    // <div >


        <header>
            <div className={styles.hdTop}>
                <div className={styles.hdContact}>
                    <p className={styles.email}>EKSPRESS@mail.com</p>
                    <p className={styles.phNumber}>+1 (333) 000-0000</p>
                </div>

                <button className={styles.hdBtn}>Get Quote</button>
            </div>
            <div className={styles.hdBottom}>
                <p className={styles.hdLogo}>Ekspress</p>
                
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/">About Us</a></li>
                    <li><a href="/">Services</a></li>
                    <li><a href="/">Contact Us</a></li>
                    <li><a href="/">Blog</a></li>
                </ul>
            </div>
        </header>
    // </div>
  )
}

export default Header
