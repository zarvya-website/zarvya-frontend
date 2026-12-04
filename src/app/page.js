'use client'

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

export default function Home() {
    return (
        <>
            <section className="hero-section">
                <Swiper  slidesPerView={1} pagination={{
                    clickable: true,
                }} modules={[Pagination]} className="heroSwiper">
                    <SwiperSlide>
                        <div className="img-box">
                            <Image src="/images/slider-01.webp" alt="slider-1" className="img-fluid" width={1600} height={600} />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="img-box">
                            <Image src="/images/slider-02.webp" alt="slider-2" className="img-fluid" width={1600} height={600} />
                        </div>
                    </SwiperSlide>
                </Swiper>
            </section>

            <section className="section-padding intro">
                <div className="container p-0">
                    <div className="row justify-content-center">
                        <div className="col-md-8 text-center p-0">
                            <div className="content-area">
                                <Image src="/images/flower.webp" alt="flower" className="img-fluid" width={58} height={65} />
                                <p>Discover a world of handcrafted juttis, exquisite mojris, elegant potli bags and timeless ethnic accessories. Each creation brings together intricate craftsmanship, beautiful detailing and the richness of Indian artistry, thoughtfully designed to complement every occasion.</p>
                                <span>Explore the ZARVYA collection, where heritage, creativity and contemporary style come together in every detail.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-us">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-5 p-0">
                            <div className="content-area">
                                <Image src="/images/leaf.webp" alt="leaf" className="img-fluid" width={200} height={133} />
                                <h2>About Zarvya</h2>
                                <p>Zarvya is a women-led handicrafts and lifestyle brand founded by <b>Ms Barkha Garg</b> and <b>Ms Aarti Gomes Vaid.</b> Dedicated to promoting and to bring forth to the world, India's rich heritage, through a vast array of premium handcrafted products. Our collection includes traditional <b>juttis, mojris, potli bags, clutches, Banjara bags,</b> other <b>handcrafted fashion accessories</b> and a lot more.</p>
                                <Link href="/">Know more</Link>
                            </div>
                        </div>
                        <div className="col-md-5 img-box">
                            
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding product-sec">
                <div className="container-fluid">
                    <div className="section-heading">
                        <h2>Trending & New</h2>
                    </div>
                    <div className="product-grid">
                        <Link href="/" className="product-box">
                            <div className="img-box">
                                <Image src="/images/product-01.webp" alt="product-image" className="img-main" width={333} height={444} />
                                <Image src="/images/women-jutties.webp" alt="product-image" className="img-hover" width={333} height={444} />
                            </div>
                            <div className="content-area">
                                <h3>Product Name</h3>
                            </div>
                        </Link>
                        <Link href="/" className="product-box">
                            <div className="img-box">
                                <Image src="/images/product-02.webp" alt="product-image" className="img-main" width={333} height={444} />
                                <Image src="/images/product-03.webp" alt="product-image" className="img-hover" width={333} height={444} />
                            </div>
                            <div className="content-area">
                                <h3>Product Name</h3>
                            </div>
                        </Link>
                        <Link href="/" className="product-box">
                            <div className="img-box">
                                <Image src="/images/product-03.webp" alt="product-image" className="img-main" width={333} height={444} />
                                <Image src="/images/men-juttis.webp" alt="product-image" className="img-hover" width={333} height={444} />
                            </div>
                            <div className="content-area">
                                <h3>Product Name</h3>
                            </div>
                        </Link>
                        <Link href="/" className="product-box">
                            <div className="img-box">
                                <Image src="/images/product-04.webp" alt="product-image" className="img-main" width={333} height={444} />
                                <Image src="/images/bangles.webp" alt="product-image" className="img-hover" width={333} height={444} />
                            </div>
                            <div className="content-area">
                                <h3>Product Name</h3>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="usp-section">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3">
                            <div className="usp-box">
                                <Image src="/images/exclusive.webp" alt="exclusive" className="img-fluid" width={55} height={48} />
                                <span>Curated <br/> Exclusivity</span>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="usp-box">
                                <Image src="/images/handcraft.webp" alt="handcraft" className="img-fluid" width={55} height={48} />
                                <span>Age-old <br/> Crafts</span>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="usp-box">
                                <Image src="/images/contemporary.webp" alt="contemporary" className="img-fluid" width={45} height={34} />
                                <span>Heritage Meets <br/> Modernity</span>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="usp-box">
                                <img src="/images/artisan.webp" alt="artisan" className="img-fluid" width={45} height={28} />
                                <span>Empowering Artisan <br/> Communities</span>
                            </div>
                        </div>
                    
                    </div>
                </div>
            </section>

            <section className="about-architect">
                <div className="container">
                    <div className="row">
                        <div className="col-md-7">
                            <div className="about-image">
                                <Image src="/images/artisan-02.webp" alt="about-architect" className="img-fluid w-100 mb-5" width={746} height={419} />
                            </div>
                            <p>Our vision is to make Indian artistry relevant to today's world, while preserving its originality and cultural footprint. To carry India's timeless craftsmanship beyond borders, weaving the soul of Indian tradition and the aspirations of the craftsmen with the spirit of modern design and giving Indian artistry a home in contemporary lifestyles across the world. </p>
                            <q>Carrying India's timeless craftsmanship beyond borders, giving Indian artistry a home in contemporary lifestyles across the world.</q>
                        </div>
                        <div className="col-md-5">
                            <div className="content">
                                <div className="vision-heading">
                                    <h2>Our Inspiration, Our Vision.</h2>
                                    <span>Rooted in heritage, inspired by creativity, designed for the world.</span>
                                </div>
                                <div className="about-video">
                                        <video autoPlay muted loop playsInline controls preload="auto" className="about-video__media">
                                        <source src="/videos/about-video.mp4" type="video/mp4" />
                                    </video>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding artisans-sec">
                <div className="container">
                    <div className="row">
                        <div className="col-md-7 p-0">
                            <div className="content-area">
                                <h2>Celebrating the Hands That Keep Traditions Alive</h2>
                                <p>Behind every handcrafted creation is a woman whose hands carry generations of artistry, patience and passion. From intricate embroidery to traditional decorative crafts, our women artisans transform cultural heritage into timeless expressions of beauty.</p>
                                <p>We believe in creating meaningful opportunities for women, celebrating their skills, supporting their livelihoods and helping their craftsmanship reach homes across the world.</p>
                                <span>Every creation tells a story. Every woman artisan makes it extraordinary.</span>
                            </div>
                        </div>
                        <div className="col-md-5 p-0">
                            <Swiper slidesPerView={1} className="imageSwiper">
                                <SwiperSlide>
                                    <div className="img-box">
                                        <Image src="/images/artisan-01.webp" alt="artisan-01" className="img-fluid" width={550} height={540} />
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="img-box">
                                        <Image src="/images/artisan-02.webp" alt="artisan-01" className="img-fluid" width={550} height={540} />
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="img-box">
                                        <Image src="/images/artisan-03.webp" alt="artisan-03" className="img-fluid" width={550} height={540} />
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                </div>
            </section>

            <section className="view-product">
                <div className="container-fluid p-0">
                    <div className="view-grid">
                        <div className="left-side product-scene">
                            <Image src="/images/product-scene-1.webp" alt="Handcrafted home decor" className="img-fluid" width={506} height={560} />
                            <div className="product-hotspot" style={{
                                top: '35%',
                                left: '55%'
                            }}>
                                <button className="hotspot-btn">+</button>
                                <Link href="#" className="product-card">
                                    <Image src="/images/product-scene-1.webp" alt="Brass Decor" width={70} height={70} />
                                    <div className="product-info">
                                        <h4>Handcrafted Brass Decor</h4>
                                        <span>VIEW PRODUCT ↗</span>
                                    </div>
                                </Link>
                            </div>
                            <div className="product-hotspot" style={{
                                top: '70%',
                                left: '28%'
                            }}>
                                <button className="hotspot-btn">+</button>
                                <Link href="#" className="product-card">
                                    <Image src="/images/product-scene-1.webp" alt="Brass Decor" width={70} height={70} />
                                    <div className="product-info">
                                        <h4>Handcrafted Brass Decor</h4>
                                        <span>VIEW PRODUCT ↗</span>
                                    </div>
                                </Link>
                            </div>
                        </div>
                        <div className="content-area text-center">
                            <h2>Where tradition finds a home.</h2>
                            <Image src="/images/top-line.webp" alt="top-line" className="img-fluid mb-4" width={500} height={103} />
                            <p> From timeless handcrafted treasures to thoughtfully designed lifestyle accents, every creation carries a story of artistry, culture and care.</p>
                            <p> Discover the beauty of handmade, where heritage meets contemporary living and every detail is made to be cherished.</p>
                        </div>
                        <div className="right-side product-scene">
                            <Image src="/images/product-scene-2.webp" alt="Indian handcrafted fashion" className="img-fluid" width={506} height={560} />
                            <div className="product-hotspot" style={{
                                bottom: '10%',
                                left: '65%'
                            }}>
                                <button className="hotspot-btn">+</button>
                            </div>
                            <div className="product-hotspot" style={{
                                top: '51%',
                                left: '47%'
                            }}>
                                <button className="hotspot-btn">+</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="blogs section-padding">
                <div className="container">
                    <div className="section-heading">
                        <h2>Our Latest Insight</h2>
                    </div>
                    <div className="row">
                        <div className="col-md-4">
                            <div className="blog-box">
                                <div className="img-box">
                                    <Image src="/images/artisan-01.webp" alt="blog-image" className="img-fluid" width={415} height={444} />
                                </div>
                                <div className="content-area">
                                    <h2>Lorem Ipsum is simply dummy text of the printing and typesetting industry</h2>
                                    <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution</p>
                                    <Link href="">Read More</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="blog-box">
                                <div className="img-box">
                                    <Image src="/images/artisan-02.webp" alt="blog-image" className="img-fluid" width={415} height={444} />
                                </div>
                                <div className="content-area">
                                    <h2>Lorem Ipsum is simply dummy text of the printing and typesetting industry</h2>
                                    <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution</p>
                                    <Link href="">Read More</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="blog-box">
                                <div className="img-box">
                                    <Image src="/images/artisan-03.webp" alt="blog-image" className="img-fluid" width={415} height={444} />
                                </div>
                                <div className="content-area">
                                    <h2>Lorem Ipsum is simply dummy text of the printing and typesetting industry</h2>
                                    <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution</p>
                                    <Link href="">Read More</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}