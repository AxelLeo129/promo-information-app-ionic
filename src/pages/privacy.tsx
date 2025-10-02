import React from "react";
import { IonContent, IonButton } from "@ionic/react";

import logo from "../img/logo.png";

function PrivacyPolicy() {
	return (
		<IonContent>
			<main>
				<nav>
					<img src={logo} alt="Famosa" />
				</nav>
				
				<div className="legal">
					<h2>Privacy Policy</h2>
					<small>Last updated: 2024/09/25</small>

					<h3>Introduction</h3>
					<small>This Privacy Policy applies to the Famosa mobile application ("App") developed and operated by Central Beer Import & Export, Inc. ("we," "us," or "our"). This policy describes how we collect, use, and share your information when you use our App.</small>

					<h3>Information We Collect</h3>
					<small>Our App collects the following types of information:</small>
					<ul>
						<li><small>Geolocation data: With your permission, we collect your device's location to show you nearby places where you can purchase Famosa beer.</small></li>
						<li><small>Device information: We may collect information about your mobile device, including device type, operating system, and unique device identifiers.</small></li>
					</ul>

					<h3>How We Use Your Information</h3>
					<small>We use the collected information for the following purposes:</small>
					<ul>
						<li><small>To provide and improve our App's functionality, specifically to show you nearby locations where Famosa beer is available.</small></li>
						<li><small>To analyze App usage and improve user experience.</small></li>
						<li><small>To comply with legal obligations.</small></li>
					</ul>

					<h3>Data Sharing</h3>
					<small>We do not sell, rent, or share your personal information with third parties, except in the following circumstances:</small>
					<ul>
						<li><small>With service providers who assist us in operating the App and providing services to you (e.g., hosting providers, map service providers).</small></li>
						<li><small>If required by law or to respond to legal process.</small></li>
						<li><small>To protect our rights, privacy, safety, or property, or that of our users or others.</small></li>
					</ul>

					<h3>Data Security</h3>
					<small>We implement appropriate technical and organizational measures to protect your personal information against unauthorized or unlawful processing, accidental loss, destruction, or damage.</small>

					<h3>Data Retention and Deletion</h3>
					<small>We retain your geolocation data only for the duration of your App session. This data is not stored or retained after you close the App. Other non-personal data may be retained for a longer period for analytical purposes.</small>

					<h3>Your Rights</h3>
					<small>You have the right to:</small>
					<ul>
						<li><small>Access, correct, or delete your personal information.</small></li>
						<li><small>Withdraw your consent for location tracking at any time through your device settings.</small></li>
						<li><small>Object to the processing of your personal information.</small></li>
					</ul>

					<h3>Changes to This Policy</h3>
					<small>We may update this Privacy Policy from time to time. The most current version will always be posted on our App and website.</small>

					<h3>Contact Us</h3>
					<small>If you have any questions or concerns about this Privacy Policy, please contact us at:</small>
					<ul>
						<li><small>Email: <a href="mailto:privacy@centralbeer.com">privacy@centralbeer.com</a></small></li>
						<li><small>Phone: <a href="tel:+13054159944">(305) 415-9944</a></small></li>
						<li><small>Postal address: 175 SW 7TH STREET SUITE 1502, MIAMI, FLORIDA 33130</small></li>
					</ul>

					<h3>Age Restriction</h3>
					<small>The App is intended for use by individuals who are at least 21 years old and in jurisdictions where alcohol consumption is legal. We do not knowingly collect personal information from persons under the age of 21.</small>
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
export default PrivacyPolicy;
