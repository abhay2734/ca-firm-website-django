import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL;

function Services() {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/api/services/").then((res) => {
      if (res.data.success) {
        setServices(res.data.data);
      }
    });
  }, []);

  const handleEnquire = (e, serviceId) => {
    e.stopPropagation();

    navigate("/", {
      state: {
        scrollTo: "contact",
        serviceId: serviceId,
      },
    });
  };

  return (
    <>
      {/* ========================= PAGE HEADER ========================= */}
      <section className="page-header py-5 bg-light">
        <div className="container">
          <h1 className="fw-bold text-center">Our Services</h1>
          <p className="text-center text-muted mt-2">
            Professional solutions tailored to your business and compliance needs
          </p>
        </div>
      </section>

      {/* ========================= SERVICES LIST ========================= */}
      <section className="services-section py-5">
        <div className="container">
          <div className="row g-4 justify-content-center">

            {services.map((service) => (
              <div key={service.id} className="col-md-6 col-lg-4 d-flex">

                <div
                  className="card h-100 shadow-sm service-card w-100"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/services/${service.slug}`)}
                >

                  {service.image && (
                    <div className="service-image-wrapper">
                      <img
                        src={`${BACKEND_URL}${service.image}`}
                        alt={service.name}
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="card-body d-flex flex-column">

                    <h5 className="card-title fw-semibold">
                      {service.name}
                    </h5>

                    <p className="card-text text-muted">
                      {service.short_description}
                    </p>

                    <div className="mt-auto d-flex gap-2">

                      <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/services/${service.slug}`);
                        }}
                      >
                        Read More
                      </button>

                      <button
                        className="btn btn-primary btn-sm"
                        onClick={(e) => handleEnquire(e, service.id)}
                      >
                        Enquire Now
                      </button>

                    </div>

                  </div>

                </div>

              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
