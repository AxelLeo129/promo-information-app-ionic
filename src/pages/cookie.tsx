import React from "react";
import { IonContent, IonButton } from "@ionic/react";

import logo from "../img/logo.png";

function CookiePolicy() {
	return (
		<IonContent>
			<main>
				<nav>
					<img src={logo} alt="Famosa" />
				</nav>
                <div className="legal">
                    <h2>Cookie Policy</h2>
                    <small>Here is presented the Cookie Policy for our websites and applications.</small>

                    <h3>Use of Cookies</h3>
                    <small>Multiple websites, including <a href="http://www.famosa.beer">www.famosa.beer</a>, <a href="http://www.centralbeer.com">www.centralbeer.com</a> (the “Websites”), or applications for computers, mobile phones, and mobile devices, such as Famosa App for Android devices or Famosa App for iPhone devices (the “Application”), employ “cookies” and/or similar tools such as, but not limited to, “pixel tags”, “clear GIFs”, and “web beacons” to improve and enhance your user experience and to improve the overall website or application performance.</small>
                    <small>Central Beer, Import & Export, Inc (the “Company”) utilizes the term “cookies” in this Cookie Policy to refer to all such tools.</small>

                    <h3>What is a Cookie?</h3>
                    <small>A cookie is a small piece of data stored on a user's device by a website to track interactions, enhance usability, and personalize the experience. There are two types of cookies:</small>
                    <ul>
                        <li><small><strong>Session Cookies:</strong> Temporary cookies that are deleted after closing the browser.</small></li>
                        <li><small><strong>Persistent Cookies:</strong> Cookies that remain stored for future visits.</small></li>
                    </ul>
                    <small>This data helps improve the usability and functionality of the website by enabling personalization, maintaining user sessions (e.g., staying logged in), or delivering targeted advertisements.</small>

                    <h3>Example of Cookie Use</h3>
                    <small>For example, when accessing the Company’s Websites or Application and filling out your date of birth to confirm that you are at least 21 years of age, if you click "remember me" or "access," a cookie will be used to store the information that you comply with the age requirement. On future visits, this will save you from re-entering the same information. This cookie is of limited duration and will expire after a certain time, erasing all the stored user data.</small>

                    <h3>Analytical and Marketing Cookies</h3>
                    <small>The Company and its service providers may also use cookies to analyze how users interact with the Website, analyze the performance of the Website or the Application, and provide a satisfying user experience.</small>
                    <small>Additionally, cookies may be used in connection with marketing research, compliance analysis, and ensuring adherence to the Company’s Terms & Conditions of Use.</small>

                    <h3>How to Disable Cookies</h3>
                    <small>If you wish to disable the Company’s cookies or opt-out of any service that tracks your navigation and interaction over the Websites or the Applications, please follow the instructions provided by the provider of your personal internet or mobile browser. Each browser or mobile device has specific settings for managing cookies and tracking.</small>

                    <h3>Contact Us</h3>
                    <small>If you have any more questions regarding this Cookie Policy, please contact us using the following methods:</small>
                    <ul>
                        <li><small>Email: <a href="mailto:customer.experience@centralbeer.com">customer.experience@centralbeer.com</a></small></li>
						<li><small>Phone: <a href="tel:+13054159944">(305) 415-9944</a>, <a href="tel:+13054159966">(305) 415-9966</a></small></li>
                        <li><small>Postal Address: 175 SW 7TH STREET SUITE 1502, MIAMI, FLORIDA 33130</small></li>
                    </ul>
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
export default CookiePolicy;
