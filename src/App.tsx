import React, { useState, useEffect, useContext } from "react";
import {
	IonApp,
	IonIcon,
	IonLabel,
	IonRouterOutlet,
	IonTabBar,
	IonTabButton,
	IonTabs,
	setupIonicReact,
} from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Redirect, Route, useHistory } from "react-router-dom";
import { home, location, newspaper, calendar, bulb, camera } from 'ionicons/icons';
import { UserContext } from "./context/UserProvider";
import Map from "./pages/map";
import News from "./pages/news";
import Quiz from "./pages/quiz";
import Frames from "./pages/frames";
import AgeCheck from "./pages/AgeCheck";
import YoungerAge from "./pages/YoungerAge";
import PrivacyPolicy from "./pages/privacy";
import TermsAndConditions from "./pages/terms";
import PrivacyCalifornia from "./pages/california";
import CookiePolicy from "./pages/cookie";
import { DataProvider } from "./services/DataService";
import './i18n';
import { useTranslation } from "react-i18next";
import Home from "./pages/Home";

import "@ionic/react/css/core.css";
import "@ionic/react/css/structure.css";
import { SplashScreen } from '@capacitor/splash-screen';
import "./theme/variables.css";

setupIonicReact();

const ReturnLoginOrHome: React.FC = () => {
	const history = useHistory();
	const { user } = useContext(UserContext) ?? {};

	useEffect(() => {
		if (user) {
			history.push("/home");
		} else {
			history.push("/age");
		}
	}, [user, history]);

	return null;
};

const App: React.FC = () => {
	const { user, checkAuth } = useContext(UserContext) ?? {};
	const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
	const { t } = useTranslation();

/*
	useEffect(() => {
		// Mostrar la pantalla de inicio
		SplashScreen.show({
			showDuration: 1000,
			autoHide: true
		});

		// Ocluir la pantalla de inicio después de que la aplicación esté lista
		setTimeout(() => {
			SplashScreen.hide();
		}, 3000);
	}, []);*/



	useEffect(() => {
		checkAuth?.();
	}, [checkAuth]);

	useEffect(() => {
		if (user) {
			setIsAuthenticated(true);
		} else {
			setIsAuthenticated(false);
		}
	}, [user]);

	return (
		<IonApp>
			{isAuthenticated ? (
				<DataProvider>
					<IonReactRouter>
						<IonTabs>
							<IonRouterOutlet>
								<ReturnLoginOrHome />
								<Route exact path="/home" component={Home} />
								<Route exact path="/map" component={Map} />
								<Route exact path="/news" component={News} />
								<Route exact path="/quiz" component={Quiz} />
								<Route exact path="/frames" component={Frames} />
								<Route exact path="/terms-condition" component={TermsAndConditions} />
								<Route exact path="/privacy-policy" component={PrivacyPolicy} />
								<Route exact path="/privacy-california" component={PrivacyCalifornia} />
								<Route exact path="/cookie-policy" component={CookiePolicy} />
								<Route exact path="/" render={() => <Redirect to="/home" />} />
							</IonRouterOutlet>
							<IonTabBar slot="bottom">
								<IonTabButton tab="home" href="/home">
									<IonIcon icon={home} />
									<IonLabel>{"Home"}</IonLabel>
								</IonTabButton>
								<IonTabButton tab="map" href="/map">
									<IonIcon icon={location} />
									<IonLabel>{"Locations"}</IonLabel>
								</IonTabButton>
								<IonTabButton tab="news" href="/news">
									<IonIcon icon={newspaper} />
									<IonLabel>{"News"}</IonLabel>
								</IonTabButton>
								<IonTabButton tab="frames" href="/frames">
									<IonIcon icon={camera} />
									<IonLabel>{"Frames"}</IonLabel>
								</IonTabButton>
								<IonTabButton tab="quiz" href="/quiz">
									<IonIcon icon={bulb} />
									<IonLabel>{"Quiz"}</IonLabel>
								</IonTabButton>
							</IonTabBar>
						</IonTabs>
					</IonReactRouter>
				</DataProvider>
			) : (
				<IonReactRouter>
					<IonTabs>
						<IonRouterOutlet>
							<ReturnLoginOrHome />
							<Route exact path="/cookie-policy" component={CookiePolicy} />
							<Route exact path="/privacy-policy" component={PrivacyPolicy} />
							<Route exact path="/privacy-california" component={PrivacyCalifornia} />
							<Route exact path="/terms-condition" component={TermsAndConditions} />
							<Route exact path="/younger-age" component={YoungerAge} />
							<Route exact path="/age" component={AgeCheck} />
							<Route exact path="/" render={() => <Redirect to="/age" />} />
						</IonRouterOutlet>
						<IonTabBar slot="bottom">
							<IonTabButton tab="age" href="/age">
								<IonIcon aria-hidden="true" icon={calendar} />
								<IonLabel>Age Verificator</IonLabel>
							</IonTabButton>
						</IonTabBar>
					</IonTabs>
				</IonReactRouter>
			)}
		</IonApp>
	);
};

export default App;
