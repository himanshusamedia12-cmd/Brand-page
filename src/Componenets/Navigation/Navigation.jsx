import styles from "./Navigation.module.css"
import brandLogo from "../../Images/brand_logo.png";
import { IoMenu } from "react-icons/io5";


const Navigation = ({navItems , setMenu}) => {
   

    return (<div className={styles.naveContainer}>
          
          <div className={styles.logoMenu}>
            <IoMenu className={styles.menu} onClick={() =>{
                setMenu(true);
            }} />
            <img className={styles.brandLogo} src={brandLogo} />
      </div>

        <nav className={styles.navbar}>
            {
                navItems.map((item, index) => {
                    return (<li key={index} className={styles.navItems}>
                        <a href={item.navlink} className={styles.navItems} id={styles.navAnker}>
                            {item.Name}
                        </a>

                    </li>
                    )
                })
            }

        </nav>

        <button className={styles.button}>Login</button>


    </div>)

}


export default Navigation