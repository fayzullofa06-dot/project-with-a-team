import React from 'react'
import styles from "./Products.module.css"

const Products = () => {
  return (
    <div>
        {/* hero section start*/}
      <div className={styles.hero}>
            <div className={styles.aboutHero}>
                <p className={styles.desc1}>we are best logistic company</p>
                <p className={styles.desc2}>Streamline Your Shipping with <br /> Our Cargo Services</p>
                <p className={styles.desc3}>Simplify your shipping process and make it more efficient with our <br />cargo services. From start to finish, we'll handle everything to ensure <br /> your cargo arrives safely.</p>

                <div className={styles.heroBottom}>
                    <div className={styles.hr1}>
                      <img src="./hero.png" alt="" />

                      <div className={styles.indicator}>
                        <div className={styles.indicator1}>
                          <p className={styles.indicatorNum}>26 K</p>
                          <p className={styles.indicatorText}>Satisfied Clients</p>
                        </div>

                        <div className={styles.indicator1}>
                          <p className={styles.indicatorNum}>12 +</p>
                          <p className={styles.indicatorText}>Years of Experience</p>
                        </div>
                      </div>
                  </div>

                  <div className={styles.hr2}>

                    <div className={styles.hrNav}>
                      <a href="/">Tracking</a>
                      <a href="/">Rate & Ship</a>
                    </div>

                    <div className={styles.hrFormCont}>
                      <div className={styles.hrForm}>
                        <input type="text" placeholder='tracking id' />
                        <button>track</button>

                      </div>

                      <p className={styles.hrText}>See the tracking id on shipping document. <span>Help</span></p>
                    </div>
                  </div>


                </div>
            </div>
      </div>

      {/* hero  section end*/}

      {/* 3-section start  */}
      <div className={styles.section3}>
        <p className={styles.subtitle}>Our Services</p>
        <p className={styles.title}>Efficient and Reliable Shipping with FastGo</p>

        <div className={styles.blogsContainer}>
          <div className={styles.blog}>
            <img src="" alt="" />
          </div>
        </div>
      </div>
      {/* 3-section end  */}



    </div>
  )
}

export default Products
