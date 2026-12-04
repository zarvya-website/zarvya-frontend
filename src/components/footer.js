import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faInstagram, faYoutube, faLinkedinIn, faLinktree, faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
    return (
        <>
            <footer>
                <div className="container">
                    <div className="footer-top">
                        <div className="footer-tagline">
                            <h2>Where heritage meets <br/> <em>timeless elegance.</em></h2>
                        </div>

                        <div className="footer-newsletter">
                            <Link href="/contact">Bulk & Wholesale Enquiry <FontAwesomeIcon icon={faArrowRight} /></Link>
                            {/* <h3>Join the ZARVYA Family</h3>
                            <p>Subscribe to discover handcrafted treasures and exclusive collections.</p>
                            <form className="newsletter-form">
                                <input type="email" placeholder="Enter your email address..." />
                                <button type="submit">Subscribe <span>→</span></button>
                            </form> */}
                        </div>
                    </div>
                    <div className="footer-divider"></div>
                    <div className="footer-main">
                        <div className="footer-about">
                            <Link href="/">
                                <Image src="/images/zarvya-logo-light.webp" alt="logo" className="img-fluid" width={120} height={68} />
                            </Link>
                            <p>
                                Celebrating India's rich heritage through thoughtfully
                                handcrafted creations. Bringing traditional artistry
                                and contemporary elegance together.
                            </p>
                        </div>
                        <div className="footer-column">
                            <h4>ABOUT ZARVYA</h4>
                            <ul>
                                <li><Link href="#">Our Story</Link></li>
                                <li><Link href="#">Our Artisans</Link></li>
                                <li><Link href="#">Our Mission</Link></li>
                                <li><Link href="#">FAQs</Link></li>
                                <li><Link href="#">Blogs</Link></li>
                            </ul>
                        </div>
                        <div className="footer-column">
                            <h4>COLLECTIONS</h4>
                            <ul>
                                <li><Link href="#">Zarvya Addon</Link></li>
                                <li><Link href="#">Zarvya Living</Link></li>
                                <li><Link href="#">Zarvya Decor</Link></li>
                                <li><Link href="#">Zarvya Gifting</Link></li>
                                <li><Link href="#">Zarvya Tableware</Link></li>
                            </ul>
                        </div>
                        <div className="footer-column">
                            <h4>QUICK LINKS</h4>
                            <ul>
                                <li><Link href="#">Privacy Policy</Link></li>
                                <li><Link href="#">Terms & Conditions</Link></li>
                            </ul>
                        </div>
                        <div className="footer-column">
                            <h4>GET IN TOUCH</h4>
                            <ul>
                                <li><Link href="mailto:zarvyacrafts@gmail.com">zarvyacrafts@gmail.com</Link></li>
                                <li><Link href="tel:+919319997765">+91-9319997765</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-divider bottom-divider"></div>
                    <div className="footer-bottom">
                        <p>© 2026 <span>ZARVYA</span>. All Rights Reserved.</p>
                        <div className="footer-social">
                            <Link href="https://www.facebook.com/zarvyacrafts" target="_blank">
                                <FontAwesomeIcon icon={faFacebook} />
                            </Link>
                            <Link href="https://www.instagram.com/zarvyacrafts" target="_blank">
                                <FontAwesomeIcon icon={faInstagram} />
                            </Link>
                            <Link href="https://www.youtube.com/@zarvyacrafts" target="_blank">
                                <FontAwesomeIcon icon={faYoutube} />
                            </Link>
                            <Link href="https://www.linkedin.com/company/zarvya-crafts" target="_blank">
                                <FontAwesomeIcon icon={faLinkedinIn} />
                            </Link>
                        </div>
                        <p>Crafted with heritage & heart.</p>
                    </div>
                </div>
            </footer>

            <div className="social-side d-flex align-items-center flex-column justify-content-center">
                <ul className="socials d-flex flex-column-reverse">
                    <li>
                        <Link href="https://www.facebook.com/zarvyacrafts" target="_blank">
                            <FontAwesomeIcon icon={faFacebook} /><span>Facebook</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="https://www.instagram.com/zarvyacrafts" target="_blank">
                            <FontAwesomeIcon icon={faInstagram} /><span>Instagram</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="https://www.youtube.com/@zarvyacrafts" target="_blank">
                            <FontAwesomeIcon icon={faYoutube} /><span>Youtube</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="https://www.linkedin.com/company/zarvya-crafts" target="_blank">
                            <FontAwesomeIcon icon={faLinkedinIn} /><span>Linkedin</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="https://linktr.ee/zarvyacrafts" target="_blank">
                            <FontAwesomeIcon icon={faLinktree} /><span>Linktree</span>
                        </Link>
                    </li>
                </ul>
                <div className="icon">FOLLOW US</div>
            </div>

            <div className="floating_btn">
                <Link target="_blank" href="https://wa.me/919871908957?text=Hi%2C%20I%20am%20interested%20in%20your%20products.%20Please%20share%20more%20details.">
                    <div className="contact_icon">
                        <FontAwesomeIcon icon={faWhatsapp} />
                    </div>
                </Link>
                <p className="text_icon">Have a Question?</p>
            </div>
        </>
    )
}