import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate } from "react-router-dom";
import API from "../api/api";


function Layout({ children }) {
    const [site, setSite] = useState(null);
    const [services, setServices] = useState([]);
    const [industries, setIndustries] = useState([]);
    const [activeSection, setActiveSection] = useState("home");

    const navigate = useNavigate();
    const location = useLocation();

    const HEADER_OFFSET = 140;

    const closeNavbar = () => {
        const navbar = document.getElementById("mainNavbar");

        if (navbar && navbar.classList.contains("show")) {
            const bsCollapse = window.bootstrap.Collapse.getInstance(navbar)
                || new window.bootstrap.Collapse(navbar);

            bsCollapse.hide();
        }
    };

    useEffect(() => {
        API.get("/api/sitesettings/").then((res) => {
            if (res.data.success) setSite(res.data.data);
        });

        API.get("/api/services/").then((res) => {
            if (res.data.success) setServices(res.data.data);
        });

        API.get("/api/industries/").then((res) => {
            if (res.data.success) setIndustries(res.data.data);
        });
    }, []);

    const sanitizeWhatsApp = (number) => {
        if (!number) return "";
        return number.replace(/[^0-9]/g, "");
    };

    // ================= SCROLL FUNCTION =================
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (!element) return;

        const top =
            element.getBoundingClientRect().top +
            window.pageYOffset -
            HEADER_OFFSET;

        window.scrollTo({
            top,
            behavior: "smooth",
        });
    };

    // ================= HANDLE NAV CLICK =================
    const handleNavClick = (sectionId) => {
        closeNavbar();   // ← ADD THIS LINE

        if (location.pathname !== "/") {
            navigate("/", { state: { scrollTo: sectionId } });
        } else {
            scrollToSection(sectionId);
        }
    };


    // ================= HANDLE SCROLL AFTER NAVIGATION =================
    useEffect(() => {
        if (location.pathname === "/" && location.state?.scrollTo) {
            const sectionId = location.state.scrollTo;

            setTimeout(() => {
                scrollToSection(sectionId);
            }, 100);

            navigate(location.pathname, { replace: true });
        }
    }, [location, navigate]);
    // ================= SCROLL DETECTION FOR ACTIVE STATE =================
    useEffect(() => {
        if (location.pathname !== "/") return;

        const sections = ["home", "about", "industries", "contact"];

        const handleScroll = () => {
            let current = "home";

            for (let section of sections) {
                const element = document.getElementById(section);
                if (!element) continue;

                const rect = element.getBoundingClientRect();

                if (rect.top - HEADER_OFFSET <= 0) {
                    current = section;
                }
            }

            setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [location.pathname]);

    // ================= RESET ACTIVE WHEN LEAVING HOME =================
    useEffect(() => {
        if (location.pathname !== "/") {
            setActiveSection("");
        }
    }, [location.pathname]);

    return (
        <>
            <Helmet>
                {site?.favicon && (
                    <link
                        rel="icon"
                        href={`${import.meta.env.VITE_API_BASE_URL}${site.favicon}`}
                    />
                )}
            </Helmet>

            {/* ================= FIXED HEADER WRAPPER ================= */}
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1055,
                }}
            >
                {/* TOP STRIP */}
                <div className="text-light py-0 small" style={{ background: "#0b2c4d" }}>
                    <div className="container d-flex justify-content-between align-items-center">
                        <a
                            href="#footer"
                            className="text-light text-decoration-none fw-semibold"
                        >
                            Get In Touch
                        </a>

                        <div className="d-flex gap-3 align-items-center">
                            <a
                                href={`https://wa.me/${site?.whatsapp_number?.replace(/[^0-9]/g, "")}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-light"
                            >
                                <i className="bi bi-whatsapp"></i>
                            </a>

                            {site?.linkedin_url && (
                                <a
                                    href={site.linkedin_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-light"
                                >
                                    <i className="bi bi-linkedin"></i>
                                </a>
                            )}
                        </div>

                    </div>
                </div>

                {/* INFO BAR */}
                <div className="bg-white border-bottom">
                    <div className="container py-1 position-relative">
                        <div
                            className="d-flex align-items-center gap-3"
                            style={{ minHeight: "48px" }}
                        >
                            {site?.logo_image && (
                                <div
                                    style={{
                                        border: "2px solid #0b2c4d",
                                        borderRadius: "6px",
                                        padding: "4px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        height: "44px",
                                    }}
                                >
                                    <img
                                        src={
                                            import.meta.env.VITE_API_BASE_URL
                                                ? `${import.meta.env.VITE_API_BASE_URL}${site.logo_image}`
                                                : site.logo_image
                                        }
                                        alt={site.firm_name}
                                        style={{ height: "36px", objectFit: "contain" }}
                                    />

                                </div>
                            )}

                            <div style={{ lineHeight: "1.3" }}>
                                <strong className="fs-6 d-block">
                                    {site?.firm_name}
                                </strong>

                                <small>
                                    <i className="bi bi-telephone-fill me-1"></i>
                                    {site?.phone_primary}
                                    &nbsp; | &nbsp;
                                    <i className="bi bi-envelope-fill me-1"></i>
                                    {site?.email}
                                </small>

                                <br />

                                <small>
                                    <i className="bi bi-geo-alt-fill me-1"></i>
                                    {site?.address}
                                </small>
                            </div>
                        </div>

                        <button
                            onClick={() => handleNavClick("contact")}
                            className="btn btn-primary btn-sm position-absolute"
                            style={{ top: "8px", right: "12px" }}
                        >
                            Contact Us
                        </button>
                    </div>
                </div>

                {/* NAVBAR */}
                <nav
                    className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm"
                    style={{ padding: "0.1rem 0" }}
                >
                    <div className="container">
                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#mainNavbar"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div className="collapse navbar-collapse" id="mainNavbar">
                            <ul className="navbar-nav ms-auto">
                                <li className="nav-item">
                                    <button
                                        className={`nav-link btn btn-link text-white ${activeSection === "home" && location.pathname === "/" ? "active" : ""}`}
                                        onClick={() => handleNavClick("home")}
                                    >
                                        Home
                                    </button>
                                </li>

                                <li className="nav-item">
                                    <button
                                        className={`nav-link btn btn-link text-white ${activeSection === "about" ? "active" : ""}`}
                                        onClick={() => handleNavClick("about")}
                                    >
                                        About Us
                                    </button>
                                </li>


                                <li className="nav-item">
                                    <button
                                        className={`nav-link btn btn-link text-white ${activeSection === "industries" ? "active" : ""}`}
                                        onClick={() => handleNavClick("industries")}
                                    >
                                        Industries
                                    </button>
                                </li>


                                <li className="nav-item dropdown">
                                    <Link
                                        className={`nav-link d-flex align-items-center gap-1 ${location.pathname.startsWith("/services") ? "active" : ""}`}
                                        to="/services"
                                        onClick={closeNavbar}
                                    >
                                        Services
                                        <i className="bi bi-caret-down-fill dropdown-caret"></i>
                                    </Link>


                                    <ul className="dropdown-menu dropdown-menu-end">
                                        <li>
                                            <Link className="dropdown-item fw-semibold" to="/services">
                                                All Services
                                            </Link>
                                        </li>
                                        <li>
                                            <hr className="dropdown-divider" />
                                        </li>

                                        {services.map((service) => (
                                            <li key={service.id}>
                                                <Link
                                                    className="dropdown-item"
                                                    to={`/services/${service.slug}`}
                                                >
                                                    {service.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li>

                                <li className="nav-item">
                                    <button
                                        className={`nav-link btn btn-link text-white ${activeSection === "contact" ? "active" : ""}`}
                                        onClick={() => handleNavClick("contact")}
                                    >
                                        Contact Us
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>

            <main style={{ paddingTop: "140px" }}>{children}</main>

            {/* FOOTER (unchanged) */}
            <footer
                id="footer"
                className="text-light pt-5 pb-4 mt-5"
                style={{ backgroundColor: "#031d38" }}
            >

                <div className="container">
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <h6 className="fw-bold mb-3">{site?.firm_name}</h6>

                            <p className="small">
                                {site?.address
                                    ? site.address.split("\n").map((line, idx) => <span key={idx}>{line}<br /></span>)
                                    : "Address not available"}
                            </p>

                            {site?.google_map_embed_url && (
                                <div className="mt-3" style={{ height: "260px" }}>
                                    <iframe
                                        src={site.google_map_embed_url}
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Location Map"
                                    ></iframe>
                                </div>
                            )}


                        </div>

                        <div className="col-md-2 mb-4">
                            <h6 className="fw-bold mb-3">Quick Links</h6>
                            <ul className="list-unstyled">
                                <li>
                                    <button
                                        className="btn btn-link text-light p-0"
                                        onClick={() => handleNavClick("home")}
                                    >
                                        Home
                                    </button>
                                </li>
                                <li>
                                    <Link to="/services" className="text-light">
                                        Services
                                    </Link>
                                </li>
                                <li>
                                    <button
                                        className="btn btn-link text-light p-0"
                                        onClick={() => handleNavClick("contact")}
                                    >
                                        Contact
                                    </button>
                                </li>
                            </ul>
                        </div>

                        <div className="col-md-3 mb-4">
                            <h6 className="fw-bold mb-3">Services</h6>
                            <ul className="list-unstyled small">
                                {services.map((service) => (
                                    <li key={service.id}>
                                        <Link
                                            to={`/services/${service.slug}`}
                                            className="text-light"
                                        >
                                            {service.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="col-md-3 mb-4">
                            <h6 className="fw-bold mb-3">Useful Links</h6>
                            <ul className="list-unstyled small">
                                <li>
                                    <a href="https://www.icai.org/" target="_blank" rel="noreferrer" className="text-light">
                                        ICAI
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.incometax.gov.in/" target="_blank" rel="noreferrer" className="text-light">
                                        Income Tax
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.gst.gov.in/" target="_blank" rel="noreferrer" className="text-light">
                                        GST
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.mca.gov.in/" target="_blank" rel="noreferrer" className="text-light">
                                        MCA
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <hr className="border-secondary" />

                    <div className="text-center small">
                        © {new Date().getFullYear()} {site?.firm_name}
                    </div>
                </div>
            </footer>

            {site?.whatsapp_number && (
                <a
                    href={`https://wa.me/${sanitizeWhatsApp(site.whatsapp_number)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="whatsapp-float-left"
                >
                    <i className="bi bi-whatsapp"></i>
                </a>
            )}
        </>
    );
}

export default Layout;
