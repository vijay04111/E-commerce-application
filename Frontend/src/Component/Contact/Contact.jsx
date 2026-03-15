import React from "react";

const Contact = () => {
  return (
    <div className="container my-5">

      <div className="text-center mb-5">
        <h2>Contact Us</h2>
        <p className="text-muted">
          Have questions? We'd love to hear from you.
        </p>
      </div>

      <div className="row g-4">

        {/* Contact Form */}
        <div className="col-lg-7">
          <div className="card shadow p-4">
            <h4 className="mb-4">Send Message</h4>

            <form>
              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>

              </div>

              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter subject"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Write your message..."
                ></textarea>
              </div>

              <button className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact Info */}
        <div className="col-lg-5">

          <div className="card shadow p-4 mb-4">
            <h4 className="mb-3">Contact Information</h4>

            <p>
              <strong>Address:</strong><br />
              Pune, Maharashtra, India
            </p>

            <p>
              <strong>Email:</strong><br />
              support@yourecommerce.com
            </p>

            <p>
              <strong>Phone:</strong><br />
              +91 9876543210
            </p>

          </div>

          {/* Map */}
          <div className="card shadow">
            <iframe
              title="map"
              src="https://maps.google.com/maps?q=pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;