'use client'

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from 'react';
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs } from 'swiper/modules';
import 'swiper/css/thumbs';
import 'swiper/css';

export default function Page() {

    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    return (
        <>
            <section className="breadcrumb-sec">
                <div className="container">
                    <nav>
                        <ol className="breadcrumb m-0">
                            <li className="breadcrumb-item">
                                <Link href='/products'>Collections</Link>
                            </li>
                            <li className="breadcrumb-item">
                                <Link href='/products/home-decor-accents'>Home Decor & Accents</Link>
                            </li>
                            <li className="breadcrumb-item active">5-Piece Rajasthani Folk Musician Set</li>
                        </ol>
                    </nav>
                </div>
            </section> 

            <section className="products-details">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="product-images">
                                <Swiper thumbs={{ swiper: thumbsSwiper }} modules={[Thumbs]} grabCursor={true}>
                                    <SwiperSlide>
                                        <div className="img-box">
                                            <Image src="/images/zarvya-addon.webp" width={636} height={500} alt="product-image" className="img-fluid" />
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="img-box">
                                            <Image src="/images/zarvya-living.webp" width={636} height={500} alt="product-image" className="img-fluid" />
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="img-box">
                                            <Image src="/images/zarvya-decor.webp" width={636} height={500} alt="product-image" className="img-fluid" />
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                            <div className="thumbs">
                                <Swiper onSwiper={setThumbsSwiper} spaceBetween={16} slidesPerView={4} modules={[Thumbs]} grabCursor={true}>
                                    <SwiperSlide>
                                        <div className="img-box">
                                            <Image src="/images/zarvya-addon.webp" width={636} height={500} alt="product-image" className="img-fluid" />
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="img-box">
                                            <Image src="/images/zarvya-living.webp" width={636} height={500} alt="product-image" className="img-fluid" />
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="img-box">
                                            <Image src="/images/zarvya-decor.webp" width={636} height={500} alt="product-image" className="img-fluid" />
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="content-area">
                                <p className="tag">Sculptures & Figurines</p>
					            <h1>5-Piece Rajasthani Folk Musician Set</h1>
                                <div className="specifications">
                                    <div className="spec-item">
                                        <h6>Material</h6>
                                        <p>Hand-painted wood with traditional lacquer and enamel colors</p>
                                    </div>
                                    <div className="spec-item">
                                        <h6>Dimensions</h6>
                                        <p>6 - 8 H each</p>
                                    </div>
                                    <div className="spec-item">
                                        <h6>Weight</h6>
                                        <p>300 - 500 g per figurine</p>
                                    </div>
                                    <div className="spec-item">
                                        <h6>HSN Code</h6>
                                        <p>4420 19 00</p>
                                    </div>
                                </div>
                                <div className="action-button">
                                    <Link href="/contact">Inquire for Wholesales <FontAwesomeIcon icon={faArrowRight} /></Link>
                                </div>
                                <div className="trust-badge">
                                    <div>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z"></path><path d="M8.5 12l2.5 2.5 4.5-5"></path></svg>
                                        Quality inspected
                                    </div>
                                    <div>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 6h12v10H2zM14 9h4l4 4v3h-8z"></path><circle cx="7" cy="17" r="2"></circle><circle cx="18" cy="17" r="2"></circle></svg>
                                        Global shipping
                                    </div>
                                </div>
                                <p className="note">* For detailed specifications, technical drawings, and private labeling options, please start a project inquiry.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section> 

            <section className="product-description">
                <div className="container">
                    <div className="content-area">
                        <span className="tag">Product Narrative</span>
                        <h2>Craftsmanship & Story</h2>
                        <p>A vibrant 5-piece set of handcrafted figurines depicting traditional Rajasthani folk musicians. Each figure is intricately painted in bright colors and represents a different musical instrument, celebrating the lively musical heritage of Rajasthan. The 5-Piece Rajasthani Folk Musician Set is a colorful tribute to the rich musical traditions of Rajasthan. Handcrafted by skilled artisans, each figurine represents a musician playing a traditional instrument commonly seen in folk performances across the desert regions of India. The set captures the spirit of Rajasthan's vibrant cultural celebrations, festivals, and royal court music traditions. The figurines are carved from wood and meticulously hand-painted with bold colors, detailed facial expressions, and decorative attire typical of Rajasthani folk performers. Their distinctive turbans, patterned garments, and expressive poses reflect the colorful identity of the region's performing arts. Instruments such as the dholak (drum), shehnai-like wind instruments, and string instruments symbolize the lively rhythms of Rajasthani folk music. Folk musician figurines like these are inspired by the traditional Kathputli (puppet) and folk storytelling traditions of Rajasthan, where music and dance have long played an essential role in cultural expression. Such decorative pieces celebrate the heritage of traveling musicians and performers who entertained royal courts and village gatherings for centuries. Perfect for living rooms, cultural displays, shelves, cafés, or themed interiors, this set brings warmth, color, and cultural storytelling into any décor setting. Displayed together, the figurines create the lively impression of a miniature folk ensemble performing in harmony.</p>
                    </div>
                </div>
            </section>

            <section className="product-dna section-padding">
                <div className="container">
                    <div className="content-area">
                        <span className="tag">Product DNA</span>
                        <h2>Architectural Specifications</h2>
                        <div className="dna-grid">
                            <div className="dna-item">
                                <div className="icon-box">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M225.6,62.64l-88-48.17a19.91,19.91,0,0,0-19.2,0l-88,48.17A20,20,0,0,0,20,80.19v95.62a20,20,0,0,0,10.4,17.55l88,48.17a19.89,19.89,0,0,0,19.2,0l88-48.17A20,20,0,0,0,236,175.81V80.19A20,20,0,0,0,225.6,62.64ZM128,36.57,200,76,128,115.4,56,76ZM44,96.79l72,39.4v76.67L44,173.44Zm96,116.07V136.19l72-39.4v76.65Z"></path></svg>
                                    <h4>Dimensions & Material</h4>
                                </div>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James.</p>
                            </div>
                            <div className="dna-item">
                                <div className="icon-box">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M208,36H48A20,20,0,0,0,28,56v56c0,54.29,26.32,87.22,48.4,105.29,23.71,19.39,47.44,26,48.44,26.29a12.1,12.1,0,0,0,6.32,0c1-.28,24.73-6.9,48.44-26.29,22.08-18.07,48.4-51,48.4-105.29V56A20,20,0,0,0,208,36Zm-4,76c0,35.71-13.09,64.69-38.91,86.15A126.28,126.28,0,0,1,128,219.38a126.14,126.14,0,0,1-37.09-21.23C65.09,176.69,52,147.71,52,112V60H204ZM79.51,144.49a12,12,0,1,1,17-17L112,143l47.51-47.52a12,12,0,0,1,17,17l-56,56a12,12,0,0,1-17,0Z"></path></svg>
                                    <h4>Quality Assurance</h4>
                                </div>
                                <p>Every piece undergoes a multi-stage QC audit—including finish consistency, stress testing, and dimensional verification—to meet North American and European retail standards.</p>
                            </div>
                            <div className="dna-item">
                                <div className="icon-box">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M100,208a12,12,0,0,1-12,12H40a28,28,0,0,1-24.23-42l29.45-50.88-4.76,1.27a12,12,0,1,1-6.2-23.18l32.77-8.77a12,12,0,0,1,14.69,8.48l8.79,32.77a12,12,0,1,1-23.17,6.22L66.08,139l-29.5,51A4,4,0,0,0,40,196H88A12,12,0,0,1,100,208ZM128,36a3.87,3.87,0,0,1,3.46,2l29.45,50.87-4.75-1.27A12,12,0,1,0,150,110.78l32.77,8.79a12,12,0,0,0,14.69-8.48L206.2,78.3A12,12,0,1,0,183,72.08l-1.31,4.86L152.23,26a28,28,0,0,0-48.46,0L80.61,66a12,12,0,1,0,20.77,12l23.16-40A3.87,3.87,0,0,1,128,36ZM240.19,178l-23.14-40a12,12,0,1,0-20.77,12l23.14,40a4,4,0,0,1-3.46,6H157l3.51-3.51a12,12,0,1,0-17-17l-24,24a12,12,0,0,0,0,17l24,24a12,12,0,1,0,17-17L157,220h59a28,28,0,0,0,24.23-42Z"></path></svg>
                                    <h4>Sustainability</h4>
                                </div>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James.</p>
                            </div>
                            <div className="dna-item">
                                <div className="icon-box">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M255.14,115.54l-14-35A19.89,19.89,0,0,0,222.58,68H196V64a12,12,0,0,0-12-12H32A20,20,0,0,0,12,72V184a20,20,0,0,0,20,20H46.06a36,36,0,0,0,67.88,0h44.12a36,36,0,0,0,67.88,0H236a20,20,0,0,0,20-20V120A21.7,21.7,0,0,0,255.14,115.54ZM196,92h23.88l6.4,16H196ZM80,204a12,12,0,1,1,12-12A12,12,0,0,1,80,204Zm92-41.92A36.32,36.32,0,0,0,158.06,180H113.94a36,36,0,0,0-67.88,0H36V140H172ZM172,116H36V76H172Zm20,88a12,12,0,1,1,12-12A12,12,0,0,1,192,204Zm40-24h-6.06A36.09,36.09,0,0,0,196,156.23V132h36Z"></path></svg>
                                    <h4>Shipping Protocols</h4>
                                </div>
                               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James.</p>
                            </div>
                            <div className="dna-item">
                                <div className="icon-box">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M208,36H48A20,20,0,0,0,28,56v56c0,54.29,26.32,87.22,48.4,105.29,23.71,19.39,47.44,26,48.44,26.29a12.1,12.1,0,0,0,6.32,0c1-.28,24.73-6.9,48.44-26.29,22.08-18.07,48.4-51,48.4-105.29V56A20,20,0,0,0,208,36Zm-4,76c0,35.71-13.09,64.69-38.91,86.15A126.28,126.28,0,0,1,128,219.38a126.14,126.14,0,0,1-37.09-21.23C65.09,176.69,52,147.71,52,112V60H204ZM79.51,144.49a12,12,0,1,1,17-17L112,143l47.51-47.52a12,12,0,0,1,17,17l-56,56a12,12,0,0,1-17,0Z"></path></svg>
                                    <h4>Quality Assurance</h4>
                                </div>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James.</p>
                            </div>
                            <div className="dna-item">
                                <div className="icon-box">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M100,208a12,12,0,0,1-12,12H40a28,28,0,0,1-24.23-42l29.45-50.88-4.76,1.27a12,12,0,1,1-6.2-23.18l32.77-8.77a12,12,0,0,1,14.69,8.48l8.79,32.77a12,12,0,1,1-23.17,6.22L66.08,139l-29.5,51A4,4,0,0,0,40,196H88A12,12,0,0,1,100,208ZM128,36a3.87,3.87,0,0,1,3.46,2l29.45,50.87-4.75-1.27A12,12,0,1,0,150,110.78l32.77,8.79a12,12,0,0,0,14.69-8.48L206.2,78.3A12,12,0,1,0,183,72.08l-1.31,4.86L152.23,26a28,28,0,0,0-48.46,0L80.61,66a12,12,0,1,0,20.77,12l23.16-40A3.87,3.87,0,0,1,128,36ZM240.19,178l-23.14-40a12,12,0,1,0-20.77,12l23.14,40a4,4,0,0,1-3.46,6H157l3.51-3.51a12,12,0,1,0-17-17l-24,24a12,12,0,0,0,0,17l24,24a12,12,0,1,0,17-17L157,220h59a28,28,0,0,0,24.23-42Z"></path></svg>
                                    <h4>Sustainability</h4>
                                </div>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James.</p>
                            </div>
                        </div>
                    </div>    
                </div>
            </section>

            <section className="related-products products section-padding">
                <div className="container-fluid">
                    <div className="content-area">
                        <span className="tag text-center">You May Also Like</span>
                        <h2 className="text-center">Explore More Handcrafted Creations</h2>
                    </div>
                    <Swiper slidesPerView={4} spaceBetween={20} grabCursor={true}>
                        <SwiperSlide>
                            <Link href="/products/zarvya-living/product-name" className="product-card">
                                <div className="img-box">
                                    <Image src="/images/zarvya-addon.webp" alt="zarvya-addon" width={327} height={436} className="img-fluid img-main" />
                                    <Image src="/images/zarvya-living.webp" alt="zarvya-living" width={327} height={436} className="img-fluid img-hover" />
                                    <span className="export-badge"><i></i> Export ready</span>
                                </div>
                                <div className="content-area">
                                    <h3>Product Name</h3>
                                </div>
                            </Link>
                        </SwiperSlide>
                        <SwiperSlide>
                            <Link href="/products/zarvya-living/product-name" className="product-card">
                                <div className="img-box">
                                    <Image src="/images/zarvya-living.webp" alt="zarvya-living" width={327} height={436} className="img-fluid img-main" />
                                    <Image src="/images/zarvya-addon.webp" alt="zarvya-addon" width={327} height={436} className="img-fluid img-hover" />
                                    <span className="export-badge"><i></i> Export ready</span>
                                </div>
                                <div className="content-area">
                                    <h3>Product Name</h3>
                                </div>
                            </Link>
                        </SwiperSlide>
                        <SwiperSlide>
                            <Link href="/products/zarvya-living/product-name" className="product-card">
                                <div className="img-box">
                                    <Image src="/images/zarvya-decor.webp" alt="zarvya-decor" width={327} height={436} className="img-fluid img-main" />
                                    <Image src="/images/zarvya-gifting.webp" alt="zarvya-gifting" width={327} height={436} className="img-fluid img-hover" />
                                    <span className="export-badge"><i></i> Export ready</span>
                                </div>
                                <div className="content-area">
                                    <h3>Product Name</h3>
                                </div>
                            </Link>
                        </SwiperSlide>
                        <SwiperSlide>
                            <Link href="/products/zarvya-living/product-name" className="product-card">
                                <div className="img-box">
                                    <Image src="/images/zarvya-gifting.webp" alt="zarvya-gifting" width={327} height={436} className="img-fluid img-main" />
                                    <Image src="/images/zarvya-decor.webp" alt="zarvya-decor" width={327} height={436} className="img-fluid img-hover" />
                                    <span className="export-badge"><i></i> Export ready</span>
                                </div>
                                <div className="content-area">
                                    <h3>Product Name</h3>
                                </div>
                            </Link>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>
        </>
    )
}