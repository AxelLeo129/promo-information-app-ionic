import React, { useContext, useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { IonContent, IonButton } from "@ionic/react";
import logo from "../img/logo.png";
import icon from "../img/cresta.png";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { UserContext } from "../context/UserProvider";
import Carousel from "./Carousel";

function Home() {
	const { login } = useContext(UserContext) ?? {};
	const { t } = useTranslation();
	const { i18n } = useTranslation();

	const changeLanguage = (language: any) => {
		React.startTransition(() => {
			i18n.changeLanguage(language);
		});
	};


	return (
		<IonContent>
			<main>
				{/* {localStorage.getItem("i18nextLng") == "en" && (
          <div
            className="contenedor_icons"
            onClick={() => changeLanguage("es")}
          >
            <p>En</p>
            <MdGTranslate />
          </div>
        )}
        {localStorage.getItem("i18nextLng") == "es" && (
          <div
            className="contenedor_icons"
            onClick={() => changeLanguage("en")}
          >
            <p>Es</p>
            <MdGTranslate />
          </div>
        )} */}
				<nav>
					<img src={logo} alt="Famosa"/>
				</nav>
				<Carousel />
				<h1>Discover Famosa</h1>  
				<p>Find your nearest store and savor the distinctive taste of our premium beer.</p>
				<div className="banner">
					<IonButton fill="clear" routerLink="/map" className="boton_img">
						<img src={icon} alt="Famosa"/>
					</IonButton>
				</div>
				
				<h2>Follow us!</h2>
				<div className="icons">
					<a href="https://www.facebook.com/famosabeerusa?mibextid=LQQJ4d" target="_blank" >{" "}<FaFacebookSquare /></a>
					<a href="https://www.instagram.com/famosabeerusa?igsh=MWlhdGhmMXQ5OHJndQ==" target="_blank" >{" "}<FaInstagram /></a>
					<a href="https://www.youtube.com/@famosabeer1365?si=pvz6ZJSinCwh2Pbe" target="_blank" >{" "}<FaYoutube /></a>
				</div>
				<div className="copyright">
					<small>Famosa® Lager Beer.</small>
					<small>Imported by Central Beer Import & Export, Inc. —&nbsp; Miami, Florida. To individuals 21 years of age or older. Drink responsibly</small>
					<a href="/cookie-policy" target="_self">Cookie Policy</a>
					<a href="/privacy-policy" target="_self">Privacy Policy</a>
					<a href="/privacy-california" target="_self">Privacy Policy California</a>
					<a href="/terms-condition" target="_self">Terms & Conditions</a>
				</div>
			</main>
		</IonContent>
	);
}
export default Home;
