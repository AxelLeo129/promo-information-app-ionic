import React from "react";
import { IonIcon, IonContent, IonButton } from "@ionic/react";
import { Share } from "@capacitor/share";

import logo from "../img/logo.png";
import icon from "../img/cresta.png";
import { link } from "ionicons/icons";

const News: React.FC = () => (
	<IonContent>
		<main>
			<nav>
				<img src={logo} alt="Famosa"/>
			</nav>
			<h1>Discover Famosa</h1>
			<p>Find your nearest store and savor the distinctive taste of our premium beer.</p>
			<div className="card">
				<div className="preview">
					<div className="options">
						<a href="https://www.facebook.com/famosabeerusa?mibextid=LQQJ4d" target="_blank" rel="noopener noreferrer">
							<IonIcon icon={link} />
						</a>
					</div>
					<dd className="eyebrown">Social</dd>
				</div>
				<h2>Cheers to Famosa on Facebook!</h2>
				<p>Join our Facebook community to celebrate Famosa beer! Share your favorite moments and discover special promotions and events just for our fans.</p>
				<dd>Famosa Admin</dd>
				<dd>•</dd>
				<dd>Dec 10, 2024</dd>
			</div>
			<div className="card">
				<div className="preview">
					<div className="options">
						<a href="https://www.instagram.com/famosabeerusa?igsh=MWlhdGhmMXQ5OHJndQ==" target="_blank" rel="noopener noreferrer">
							<IonIcon icon={link} />
						</a>
					</div>
					<dd className="eyebrown">Social</dd>
				</div>
				<h2>Discover Famosa on Instagram!</h2>
				<p>Follow us on Instagram for stunning visuals of Famosa beer, exclusive behind-the-scenes content, and updates on our latest brews and events.</p>
				<dd>Famosa Admin</dd>
				<dd>•</dd>
				<dd>Dec 10, 2024</dd>
			</div>
			<div className="card">
				<div className="preview">
					<div className="options">
						<a href="https://www.youtube.com/@famosabeer1365?si=pvz6ZJSinCwh2Pbe" target="_blank" rel="noopener noreferrer">
							<IonIcon icon={link} />
						</a>
					</div>
					<dd className="eyebrown">YouTube</dd>
				</div>
				<h2>Watch Famosa on YouTube!</h2>
				<p>Subscribe to our YouTube channel for entertaining videos about Famosa beer, including brewing processes, recipes, and customer stories.</p>
				<dd>Famosa Admin</dd>
				<dd>•</dd>
				<dd>Dec 10, 2024</dd>
			</div>
		</main>
	</IonContent>
);

export default News;
