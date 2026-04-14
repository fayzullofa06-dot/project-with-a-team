import React from 'react'
import styles from "./Footer.module.css"

function Footer() {
  return (
    <footer>

        <div className={styles.ftrTop}>
            <div className={styles.ekspress}>
                <p className={styles.ftrLogo}>Ekspress</p>
                <p className={styles.ftrDesc}>At FastGo, we believe in providing our <br /> clients with personalized and efficient <br /> logistics solutions that meet their <br /> unique needs.</p>
            </div>

            <div className={styles.navigation}>
                <p className={styles.ftrTitle}>Navigation</p>
                <li>
                    <a href="/">Home</a>
                    <a href="/">About Us</a>
                    <a href="/">Services</a>
                    <a href="/">Contact Us</a>
                </li>
            </div>

            <div className={styles.recentProject}>
                <p className={styles.ftrTitle}>Recent Project</p>
                <div className={styles.box}></div>
            </div>


            <div className={styles.ftrForm}>
                <p className={styles.ftrTitle}>Subscribe Us</p>
                <input type="email" placeholder='Enter Your Email'/>
                <button>Subscribe Now</button>

            </div>

        </div>

    

    <div className={styles.ftrBottom}>
        <p className={styles.text}>Copyright © 2023 Ekspress</p>
        <p className={styles.text}>Designed by TokoTema</p>
    </div>




    </footer>
  )
}


export default Footer
