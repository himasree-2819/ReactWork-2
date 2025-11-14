import React from "react";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section about">
                    <h3>MyWebsite</h3>
                    <p>
                        Give your furry friends the love they deserve with our premium pet food, crafted to keep them healthy, happy, and energetic. Made with high-quality ingredients and balanced nutrition, our recipes support strong bones, shiny coats, better digestion, and overall wellness. Whether it's playful pups, curious kittens, or calm  Because your pet’s happiness starts with the right food!
                    </p>
                </div>

                <div className="footer-section links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Products</li>
                        <li>Contact</li>
                    </ul>
                </div>

                <div className="footer-section contact">
                    <h4>Contact Us</h4>
                    <p>Email: ezasworld@mywebsite.com</p>
                    <p>Phone: +91 8891444203</p>
                </div>

                <div className="footer-section social">
                    <h4>Follow Us</h4>
                    <div className="social-icons">
                        <i className="fab fa-facebook-f"></i>
                        <i className="fab fa-instagram"></i>
                        <i className="fab fa-twitter"></i>
                        <i className="fab fa-linkedin-in"></i>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2025 MyWebsite | Designed with love by You</p>
            </div>
        </footer>
    );
};

export default Footer;