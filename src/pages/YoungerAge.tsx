import React, { useContext, useState } from "react";
import { IonContent, IonNavLink, IonButton, IonItem, IonIcon } from "@ionic/react";
import { arrowBack } from 'ionicons/icons';
import { useTranslation } from 'react-i18next';
import logo from "../img/logo.png";

function YoungerAge() {
	const { t } = useTranslation();

	return (
		<IonContent fullscreen>
			<main className="age">
				<img src={logo} alt="Famosa"/>
				<h1>Sorry</h1>
				<h2>This application is only for people over 21 years old.</h2>
				<div className="check">
					<IonButton routerLink="/age">
						<IonIcon icon={arrowBack} />
					</IonButton>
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
export default YoungerAge;
