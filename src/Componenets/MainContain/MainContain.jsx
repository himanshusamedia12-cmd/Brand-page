import styles from "./MainContain.module.css"
import brandImage from "../../Images/shoe_image.png"
import filpkart from "../../Images/flipkart.png"
import amazon from "../../Images/amazon.png"

const MainContain = () => {
    return (<div className={styles.MainContain}>

        <div className={styles.BrandContain} >

            <h1>YOUR FEET DESERVE THE BEST</h1>
            <p>YOUR FEET DESERVE THE BEST AND WE'RE HEART TO HELP YOU WITH OVER SHOES. YOUR FEET DESERVE THE BEST AND WE'RE HEART TO HELP YOU WITH OVER SHOES.</p>
            
            <div className={styles.buttonContainer}>
                 
                 <button className={styles.button} style={{backgroundColor: 'brown'}} >Shop Now</button>
                  <button className={styles.button}  style={{backgroundColor: 'rgb(173, 170, 170)'}}>Category</button>

            </div>

<p>Also Availabel On</p>

      
            <div className={styles.LogoContainer}>
                 <img src={filpkart} className={styles.logo}/>
                 <img src={amazon} className={styles.logo}/>
            </div>

        </div>

        <div className={styles.BrandImage}>
            <img className={styles.shoeImage} src={brandImage} alt="Brand" />
        </div>
        


    </div>)
}


export default MainContain