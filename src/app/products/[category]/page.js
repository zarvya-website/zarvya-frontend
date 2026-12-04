import Link from "next/link";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Page() {
    return (
        <>
            <section className="page-breadcrumb">
                <div className="container">
                    <div className="content-area">
                        <Link href="/products"><FontAwesomeIcon icon={faArrowLeft} />All Collections</Link>
                        <h1>Home Decor & Accents</h1>
                        <p>Exquisite collection of handcrafted home decor & accents from India.</p>
                    </div>
                </div>
            </section>
        </>
    )
}