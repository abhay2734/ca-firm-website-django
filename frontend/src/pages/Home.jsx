import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../api/api";

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL;

function Home() {
  const location = useLocation();

  const [heroSlides, setHeroSlides] = useState([]);
  const [about, setAbout] = useState(null);
  const [industries, setIndustries] = useState([]);
  const [services, setServices] = useState([]);
  const [site, setSite] = useState(null);


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // ========================= FETCH DATA =========================

  useEffect(() => {
    API.get("/api/heroslides/").then((res) => {
      if (res.data.success) setHeroSlides(res.data.data);
    });

    API.get("/api/about/").then((res) => {
      if (res.data.success) setAbout(res.data.data);
    });

    API.get("/api/industries/").then((res) => {
      if (res.data.success) setIndustries(res.data.data);
    });

    API.get("/api/services/").then((res) => {
      if (res.data.success) setServices(res.data.data);
    });

    API.get("/api/sitesettings/").then((res) => {
      if (res.data.success) setSite(res.data.data);
    });

  }, []);

  // ========================= SCROLL + AUTO SELECT =========================

  useEffect(() => {
    if (location.state?.scrollTo === "contact") {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }

      if (location.state?.serviceId) {
        setFormData((prev) => ({
          ...prev,
          service: String(location.state.serviceId),
        }));
      }
    }
  }, [location]);

  // ========================= FORM HANDLING =========================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setResponseMsg(null);
    setErrorMsg(null);

    try {
      const res = await API.post("/api/contact/", formData);

      if (res.data.success) {
        setResponseMsg(res.data.message);
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          service: "",
        });
      }
    } catch (error) {
      if (error.response) {
        setErrorMsg(error.response.data.error);
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    }

    setLoading(false);
  };

  return (
    <>
      {/* ========================= HERO ========================= */}
      <section id="home" className="hero-section">

        {heroSlides.length > 0 && (
          <div
            id="heroCarousel"
            className="carousel slide carousel-fade"
            data-bs-ride="carousel"
            data-bs-interval="2000"
          >
            <div className="carousel-indicators">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  data-bs-target="#heroCarousel"
                  data-bs-slide-to={index}
                  className={index === 0 ? "active" : ""}
                ></button>
              ))}
            </div>

            <div className="carousel-inner">
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                >
                  <img
                    src={`${BACKEND_URL}${slide.image}`}
                    className="d-block w-100 hero-bg-image"
                    alt={slide.title || "Hero Slide"}
                  />

                  {(slide.title || slide.subtitle) && (
                    <div className="carousel-caption d-none d-md-block">
                      {slide.title && (
                        <h1 className="fw-bold">{slide.title}</h1>
                      )}
                      {slide.subtitle && (
                        <p className="lead">{slide.subtitle}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        )}
      </section>

      <div className="section-divider"></div>

      {/* ========================= ABOUT ========================= */}
      <section id="about" className="py-5" style={{ scrollMarginTop: "120px" }}>
        <div className="container py-5 section-box text-center">
          <h2 className="fw-bold mb-4">
            {about?.title || "About Us"}
          </h2>
          <p className="lead mb-0">
            {about?.description || "About content will be updated soon."}
          </p>
        </div>
      </section>

      {/* ========================= INDUSTRIES ========================= */}
      <section id="industries" className="py-5 bg-light">
        <div className="container py-5">

          <div className="industries-outer-box">

            <div className="text-center mb-5">
              <h2 className="fw-bold">Industries We Serve</h2>
              <p className="text-muted mt-2">
                Expertise across diverse sectors and business domains
              </p>
            </div>

            <div className="row g-4 justify-content-center">
              {industries.map((industry) => (
                <div key={industry.id} className="col-md-6 col-lg-4 d-flex">
                  <div className="industry-card h-100 w-100">

                    {industry.icon && (
                      <div className="industry-icon">
                        <img
                          src={`${BACKEND_URL}${industry.icon}`}
                          alt={industry.name}
                          loading="lazy"
                        />
                      </div>
                    )}

                    <div className="industry-content">
                      <h5 className="fw-semibold mb-1">
                        {industry.name}
                      </h5>
                      <p className="text-muted small mb-0">
                        {industry.description}
                      </p>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ========================= CONTACT ========================= */}
      <section id="contact" className="py-5">
        <div className="container py-5 section-box">

          <div className="row mb-5">
            <div className="col text-center">
              <h2 className="fw-bold">Contact Us</h2>
              <p className="text-muted">
                We would be happy to discuss how we can assist you.
              </p>
            </div>
          </div>

          <div className="row g-4 align-items-stretch">

            <div className="col-md-6">
              <div className="card shadow-sm h-100">
                <div className="card-body p-4">

                  <form onSubmit={handleSubmit} noValidate>

                    <div className="mb-3">
                      <label className="form-label">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Please Enter Your Name..."
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Please Enter Your Email Address..."
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control"
                        placeholder="Please Enter Your Phone Number..."
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Service (Optional)</label>
                      <select
                        name="service"
                        className="form-select"
                        value={formData.service}
                        onChange={handleChange}
                      >
                        <option value="">Select Service</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Message</label>
                      <textarea
                        name="message"
                        className="form-control"
                        rows="4"
                        placeholder="Please Enter Your Message/Query..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    {responseMsg && (
                      <div className="alert alert-success">
                        {responseMsg}
                      </div>
                    )}

                    {errorMsg && (
                      <div className="alert alert-danger">
                        {errorMsg}
                      </div>
                    )}

                    <div className="text-end">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                      >
                        {loading ? "Sending..." : "Send Message"}
                      </button>
                    </div>

                  </form>

                </div>
              </div>
            </div>

            <div className="col-md-6">
             <div className="card h-100 contact-dark-card">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-4">Get in Touch</h5>
                  <p>
                    <strong>Phone:</strong><br />
                    {site?.phone_primary}
                    {site?.phone_secondary && (
                      <>
                        <br />
                        {site?.phone_secondary}
                      </>
                    )}
                  </p>

                  <p>
                    <strong>Email:</strong><br />
                    {site?.email}
                  </p>

                  <p>
                    <strong>Address:</strong><br />
                    {site?.address}
                  </p>

                  <p>
                    <strong>WhatsApp:</strong><br />
                    {site?.whatsapp_number}
                  </p>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </>
  );
}

export default Home;
