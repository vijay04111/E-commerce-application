import React from "react";

const Offices = () => {
  return (
    <div className="container my-5">

      {/* Heading */}
      <div className="text-center mb-5">
        <h2>Our Offices</h2>
        <p className="text-muted">
          We operate from multiple locations to serve our customers better.
        </p>
      </div>

      {/* Office Cards */}
      <div className="row g-4">

        {/* Pune Office */}
        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body">
              <h5 className="card-title">Pune Head Office</h5>
              <p className="card-text">
                5th Floor, Tech Park<br/>
                Baner, Pune, Maharashtra
              </p>
              <p><strong>Phone:</strong> +91 9876543210</p>
              <p><strong>Email:</strong> pune@shoper.com</p>
            </div>
          </div>
        </div>

        {/* Mumbai Office */}
        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body">
              <h5 className="card-title">Mumbai Branch</h5>
              <p className="card-text">
                Andheri Business Hub<br/>
                Andheri East, Mumbai
              </p>
              <p><strong>Phone:</strong> +91 9123456789</p>
              <p><strong>Email:</strong> mumbai@shoper.com</p>
            </div>
          </div>
        </div>

        {/* Bangalore Office */}
        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body">
              <h5 className="card-title">Bangalore Office</h5>
              <p className="card-text">
                MG Road Tech Center<br/>
                Bangalore, Karnataka
              </p>
              <p><strong>Phone:</strong> +91 9988776655</p>
              <p><strong>Email:</strong> bangalore@shoper.com</p>
            </div>
          </div>
        </div>

      </div>

      {/* Map Section */}
      <div className="mt-5">
        <div className="card shadow">
          <iframe
            title="map"
            src="https://maps.google.com/maps?q=pune&t=&z=12&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>
      </div>

    </div>
  );
};

export default Offices;