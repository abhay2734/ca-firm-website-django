import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../api/api";

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL;

function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    API.get(`/api/services/${slug}/`)
      .then((res) => {
        if (res.data.success) {
          setService(res.data.data);
        }
      })
      .catch(() => {
        navigate("/services");
      });

    API.get("/api/services/").then((res) => {
      if (res.data.success) {
        setServices(res.data.data);
      }
      setLoading(false);
    });
  }, [slug, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setFormError(null);

    try {
      const response = await API.post("/api/contact/", {
        ...formData,
        service: service.id,
      });

      if (response.data.success) {
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });

        setShowModal(false);
        setSuccessMessage("Your enquiry has been sent successfully!");

        // Auto-hide success after 4 seconds
        setTimeout(() => {
          setSuccessMessage(null);
        }, 4000);

      } else {
        setFormError(response.data.error);
      }
    } catch (error) {
      if (error.response?.data?.error) {
        setFormError(error.response.data.error);
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    }

    setSubmitting(false);
  };

  if (loading || !service) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <div>

      {/* ✅ SUCCESS ALERT */}
      {successMessage && (
        <div className="container mt-4">
          <div className="alert alert-success text-center">
            {successMessage}
          </div>
        </div>
      )}

      {/* ================= SERVICE HEADER ================= */}
      <section className="bg-light py-5 border-bottom">
        <div className="container">
          <div className="row align-items-center g-4">

            <div className="col-md-7">
              <h1 className="fw-bold mb-3">{service.name}</h1>

              <p className="lead text-muted">
                {service.short_description}
              </p>

              <button
                className="btn btn-primary btn-lg mt-3"
                onClick={() => setShowModal(true)}
              >
                Enquire Now
              </button>
            </div>

            <div className="col-md-5 text-center">
              <div className="service-detail-image">
                {service.image ? (
                  <img
                    src={`${BACKEND_URL}${service.image}`}
                    alt={service.name}
                    className="img-fluid"
                    loading="lazy"
                  />
                ) : (
                  <img
                    src="/service_placeholder.png"
                    alt={service.name}
                    className="img-fluid"
                    loading="lazy"
                  />
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SERVICE DETAILS ================= */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">

            <div className="col-lg-8">
              <h3 className="fw-bold mb-3">Service Overview</h3>

              <div
                className="text-muted service-content"
                dangerouslySetInnerHTML={{
                  __html: service.full_description,
                }}
              />
            </div>

            <div className="col-lg-4">

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h5 className="fw-bold mb-3">Need assistance?</h5>

                  <p className="small text-muted">
                    Our professionals will guide you through
                    compliance, documentation, and timelines.
                  </p>

                  <button
                    onClick={() =>
                      navigate("/", {
                        state: { scrollTo: "contact", serviceId: service.id },
                      })
                    }
                    className="btn btn-outline-primary w-100"
                  >
                    Contact Us
                  </button>
                </div>
              </div>

              <div className="card shadow-sm">
                <div className="card-body">
                  <h6 className="fw-bold mb-3">Other Services</h6>

                  <ul className="list-unstyled small mb-0">
                    {services
                      .filter((s) => s.id !== service.id)
                      .map((s) => (
                        <li key={s.id} className="mb-2">
                          <Link
                            to={`/services/${s.slug}`}
                            className="text-decoration-none"
                          >
                            {s.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ================= REACT MODAL ================= */}
      {showModal && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content">

              <div className="modal-header">
                <h6 className="modal-title">
                  Enquire about {service.name}
                </h6>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">

                {formError && (
                  <div className="alert alert-danger py-2">
                    {formError}
                  </div>
                )}

                <form onSubmit={handleSubmit}>

                  <div className="mb-2">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                      placeholder="Your Name"
                      required
                    />
                  </div>

                  <div className="mb-2">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                      placeholder="Email Address"
                      required
                    />
                  </div>

                  <div className="mb-2">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                      placeholder="Phone Number"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                      rows="3"
                      placeholder="Your requirement"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-sm w-100"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Enquiry"}
                  </button>

                </form>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default ServiceDetail;
