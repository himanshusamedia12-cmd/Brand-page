import styles from "./Navigation.module.css"
import brandLogo from "../../Images/brand_logo.png";

const Navigation = () => {
    const navItems = [
        {
            Name: "MENU",
            navlink: "/menu",
        },
        {
            Name: "LOCATION",
            navlink: "/location",
        },
        {
            Name: "ABOUT",
            navlink: "/about",
        },
        {
            Name: "CONTACT",
            navlink: "/contact",
        },
    ];

    return (<div className={styles.naveContainer}>    

        <img className={styles.brandLogo} src={brandLogo} />


        <nav className={styles.navbar}>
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

        <button className={styles.button}>Login</button>


    </div>)

}


export default Navigation