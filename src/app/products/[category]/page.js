import Link from "next/link";
import Image from "next/image";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Page() {
    return (
        <>
            <section className="page-breadcrumb">
                <div className="container">
                    <div className="content-area">
                        <Link href="/products"><FontAwesomeIcon icon={faArrowLeft} width={14} />All Collections</Link>
                        <h1>Home Decor & Accents</h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                    </div>
                </div>
            </section>

            <section className="section-padding products">
                <div className="container-fluid">
                    <div className="section-heading">
                        <div className="left-side">
                            <span>Refined Selection</span>
                            <h2>Home Decor & Accents Catalog</h2>
                            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                        </div>
                        <div className="right-side">
                            <span>55 Items in Catalog</span>
                        </div>
                    </div>
                    <ul className="nav nav-tabs">
                        <li className="nav-item">
                            <button className="nav-link active" data-bs-toggle="tab" data-bs-target="#sculptures-pane" type="button">Sculptures & Figurines <span>(29)</span></button>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link" data-bs-toggle="tab" data-bs-target="#vases-pane" type="button" role="tab">Vases & Decorative Vessels <span>(19)</span></button>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link" data-bs-toggle="tab" data-bs-target="#bowls-pane" type="button">Decorative Bowls, Boxes & Centerpieces <span>(5)</span></button>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link" data-bs-toggle="tab" data-bs-target="#lighting-pane" type="button">Lighting & Lamps <span>(2)</span></button>
                        </li>
                    </ul>
                    <div className="tab-content">
                        <div className="tab-pane fade show active" id="sculptures-pane">
                            <div className="product-grid">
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
                            </div>
                        </div>
                        <div className="tab-pane fade" id="vases-pane">vases-pane</div>
                        <div className="tab-pane fade" id="bowls-pane">bowls-pane</div>
                        <div className="tab-pane fade" id="lighting-pane">lighting-pane</div>
                    </div>
                </div>
            </section>
        </>
    )
}