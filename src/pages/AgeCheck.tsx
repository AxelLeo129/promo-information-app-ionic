import React, { useContext, useState, useEffect } from "react";
import { IonContent, IonButton, IonIcon } from "@ionic/react";
import { UserContext } from '../context/UserProvider';
import logo from "../img/logo.png";
import { checkmark, close } from 'ionicons/icons';
import { useTranslation } from 'react-i18next';

const AgeCheck: React.FC = () => {
	const { login } = useContext(UserContext) ?? {};
	const { t } = useTranslation();
	const { i18n } = useTranslation();

	const changeLanguage = (language: any) => {
		React.startTransition(() => {
			i18n.changeLanguage(language);
		});
	};

	return (
		<IonContent fullscreen>
			<main className="age">
				<img src={logo} alt="Famosa"/>
				<h2>Are you 21 years old or older?</h2>
				<div className="check">
					<IonButton routerLink="/home" onClick={() => login?.(true)}>
						<IonIcon icon={checkmark} />
					</IonButton>
					<IonButton routerLink="/younger-age">
						<IonIcon icon={close} />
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

export default AgeCheck;