import styles from "./SideNave.module.css"
import { IoMdCloseCircle } from "react-icons/io";
const SideNave = ({navItems,setMenu}) =>{
    return (<div className={styles.sideNave}>
    
      <IoMdCloseCircle className={styles.cross} onClick={() =>{
        setMenu(false);
      }}/>


<nav className={styles.MenuContainer}>
            {
                navItems.map((item, index) => {
                    return (<li key={index} className={styles.navItems}>
                        <a href={item.navlink} className={styles.navItems}>
                            {item.Name}
                        </a>

                    </li>
                    )
                })
            }

        </nav>

    </div>)
}

export default SideNave