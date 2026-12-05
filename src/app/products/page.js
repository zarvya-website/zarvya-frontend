import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function Page() {
    return (
        <>
             <section className="category-breadcrumb">
                <div className="container">
                    <div className="content-area">
                        <span className="tag">Digital Portfolio</span>
                        <h1>Curated Masterpieces.</h1>
                        <div className="divider">
                            <span></span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none">
                            <path d="M8.00005 5.0002C7.93338 5.06686 7.86672 5.13353 7.80005 5.2002C7.80005 5.33353 7.80005 5.43353 7.80005 5.5002C7.80005 5.56686 7.80005 5.66686 7.80005 5.8002C7.86672 5.86686 7.93338 5.93353 8.00005 6.0002L11.5 9.6002C11.5667 9.66686 11.6334 9.7002 11.7 9.7002C11.8334 9.76686 11.9334 9.8002 12 9.8002C12.1334 9.8002 12.2334 9.76686 12.3 9.7002C12.4334 9.7002 12.5334 9.66686 12.6 9.6002L16.1 6.0002C16.1667 5.93353 16.2334 5.86686 16.3 5.8002C16.3 5.66686 16.3 5.56686 16.3 5.5002C16.3 5.43353 16.3 5.33353 16.3 5.2002C16.2334 5.13353 16.1667 5.06686 16.1 5.0002L12.6 1.4002C12.5334 1.33353 12.4334 1.3002 12.3 1.3002C12.2334 1.23353 12.1334 1.2002 12 1.2002C11.9334 1.2002 11.8334 1.23353 11.7 1.3002C11.6334 1.3002 11.5667 1.33353 11.5 1.4002L8.00005 5.0002ZM14.5 12.6002L18 16.1002C18.0667 16.1669 18.1667 16.2335 18.3 16.3002C18.3667 16.3002 18.4667 16.3002 18.6 16.3002C18.6667 16.3002 18.7667 16.3002 18.9 16.3002C18.9667 16.2335 19.0334 16.1669 19.1 16.1002L22.6 12.6002C22.6667 12.5335 22.7334 12.4669 22.8 12.4002C22.8667 12.2669 22.9 12.1669 22.9 12.1002C22.9 11.9669 22.8667 11.8669 22.8 11.8002C22.7334 11.6669 22.6667 11.5669 22.6 11.5002L19.1 8.0002C19.0334 7.93353 18.9667 7.86686 18.9 7.8002C18.7667 7.8002 18.6667 7.8002 18.6 7.8002C18.4667 7.8002 18.3667 7.8002 18.3 7.8002C18.1667 7.86686 18.0667 7.93353 18 8.0002L14.5 11.5002C14.4334 11.5669 14.3667 11.6669 14.3 11.8002C14.3 11.8669 14.3 11.9669 14.3 12.1002C14.3 12.1669 14.3 12.2669 14.3 12.4002C14.3667 12.4669 14.4334 12.5335 14.5 12.6002ZM1.50005 11.5002C1.43338 11.5669 1.36672 11.6669 1.30005 11.8002C1.30005 11.8669 1.30005 11.9669 1.30005 12.1002C1.30005 12.1669 1.30005 12.2669 1.30005 12.4002C1.36672 12.4669 1.43338 12.5335 1.50005 12.6002L5.00005 16.1002C5.06672 16.1669 5.16672 16.2335 5.30005 16.3002C5.36672 16.3002 5.46672 16.3002 5.60005 16.3002C5.66672 16.3002 5.76672 16.3002 5.90005 16.3002C5.96672 16.2335 6.03338 16.1669 6.10005 16.1002L9.60005 12.6002C9.66672 12.5335 9.73338 12.4669 9.80005 12.4002C9.86672 12.2669 9.90005 12.1669 9.90005 12.1002C9.90005 11.9669 9.86672 11.8669 9.80005 11.8002C9.73338 11.6669 9.66672 11.5669 9.60005 11.5002L6.10005 8.0002C6.03338 7.93353 5.96672 7.86686 5.90005 7.8002C5.76672 7.8002 5.66672 7.8002 5.60005 7.8002C5.46672 7.8002 5.36672 7.8002 5.30005 7.8002C5.16672 7.86686 5.06672 7.93353 5.00005 8.0002L1.50005 11.5002ZM8.00005 18.0002C7.93338 18.0669 7.90005 18.1335 7.90005 18.2002C7.83338 18.3335 7.80005 18.4335 7.80005 18.5002C7.80005 18.6335 7.83338 18.7335 7.90005 18.8002C7.90005 18.9335 7.93338 19.0335 8.00005 19.1002L11.6 22.6002C11.6667 22.6669 11.7334 22.7335 11.8 22.8002C11.9334 22.8002 12.0334 22.8002 12.1 22.8002C12.2334 22.8002 12.3334 22.8002 12.4 22.8002C12.4667 22.7335 12.5334 22.6669 12.6 22.6002L16.2 19.1002C16.2667 19.0335 16.3 18.9335 16.3 18.8002C16.3667 18.7335 16.4 18.6335 16.4 18.5002C16.4 18.4335 16.3667 18.3335 16.3 18.2002C16.3 18.1335 16.2667 18.0669 16.2 18.0002L12.6 14.5002C12.5334 14.4335 12.4667 14.3669 12.4 14.3002C12.3334 14.2335 12.2334 14.2002 12.1 14.2002C12.0334 14.2002 11.9334 14.2335 11.8 14.3002C11.7334 14.3669 11.6667 14.4335 11.6 14.5002L8.00005 18.0002Z" fill="none" stroke="#ffbb58" strokeWidth="1" />
                            </svg>
                            <span></span>
                        </div>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting</p>
                    </div>
                </div>
             </section>

             <section className="section-padding collections">
                <div className="container">
                    <div className="grid-area">
                        <div className="item-box">
                            <Link href="/products/zarvya-addon">
                                <Image src="/images/zarvya-addon.webp" alt="zarvya-addon" width={426} height={541} className="img-fluid" />
                                <div className="content-area">
                                    <h2>Zarvya Addon</h2>
                                    <p>It is a long established fact that a reader will be distracted by the readable content.</p>
                                </div>
                                <div className="info">
                                    <span>19 Series</span>
                                </div>
                            </Link>
                        </div>
                        <div className="item-box">
                            <Link href="/products/zarvya-living">
                                <Image src="/images/zarvya-living.webp" alt="zarvya-living" width={426} height={541} className="img-fluid" />
                                <div className="content-area">
                                    <h2>Zarvya Living</h2>
                                   <p>It is a long established fact that a reader will be distracted by the readable content.</p>
                                </div>
                                <div className="info">
                                    <span>19 Series</span>
                                </div>
                            </Link>
                        </div>
                        <div className="item-box">
                            <Link href="/products/zarvya-decor">
                                <Image src="/images/zarvya-decor.webp" alt="zarvya-decor" width={426} height={541} className="img-fluid" />
                                <div className="content-area">
                                    <h2>Zarvya Decor</h2>
                                    <p>It is a long established fact that a reader will be distracted by the readable content.</p>
                                </div>
                                <div className="info">
                                    <span>19 Series</span>
                                </div>
                            </Link>
                        </div>
                        <div className="item-box">
                            <Link href="/products/zarvya-gifting">
                                <Image src="/images/zarvya-gifting.webp" alt="zarvya-gifting" width={426} height={541} className="img-fluid" />
                                <div className="content-area">
                                    <h2>Zarvya Gifting</h2>
                                    <p>It is a long established fact that a reader will be distracted by the readable content.</p>
                                </div>
                                <div className="info">
                                    <span>19 Series</span>
                                </div>
                            </Link>
                        </div>
                        <div className="item-box">
                            <Link href="/products/zarvya-tableware">
                                <Image src="/images/zarvya-tableware.webp" alt="zarvya-tableware" width={426} height={541} className="img-fluid" />
                                <div className="content-area">
                                    <h2>Zarvya Tableware</h2>
                                    <p>It is a long established fact that a reader will be distracted by the readable content.</p>
                                </div>
                                <div className="info">
                                    <span>19 Series</span>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
             </section>

             <section className="orm-sec">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="content-area">
                                <span class="tag">Custom & OEM</span>
                                <h3>Don't see exactly what you need?</h3>
                                <p>We develop custom designs, sizes and finishes for large hospitality and retail projects, produced to your specification.</p>
                                <Link href="/contact">Start a discussion <FontAwesomeIcon icon={faArrowRight} /></Link>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="process-list">
                                <div className="process-item">
                                    <h3>1. Share your brief</h3>
                                    <p>Reference images, quantities and target markets.</p>
                                </div>
                                <div className="process-item">
                                    <h3>2. Review samples</h3>
                                    <p>Approve materials, finish and details.</p>
                                </div>
                                <div className="process-item">
                                    <h3>3. Production and shipping</h3>
                                    <p>Export-ready packing and dispatch.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
             </section>
        </>
    )
}