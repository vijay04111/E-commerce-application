import React from "react";

const Company = () => {
  return (
    <div className="container my-5">

      {/* Heading */}
      <div className="text-center mb-5">
        <h2>About Our Company</h2>
        <p className="text-muted">
          We are passionate about delivering the best shopping experience.
        </p>
      </div>

      {/* About Section */}
      <div className="row align-items-center mb-5">

        <div className="col-lg-6">
          <img
            src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df"
            alt="company"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-lg-6">
          <h3>Who We Are</h3>
          <p>
            SHOPER is a modern ecommerce platform where customers can
            explore fashion products, accessories, and lifestyle items
            at affordable prices.
          </p>

          <p>
            Our mission is to provide quality products with the best
            online shopping experience.
          </p>
        </div>

      </div>

      {/* Features */}
      <div className="row text-center">

        <div className="col-md-4 mb-4">
          <div className="card shadow p-4">
            <h4>Fast Delivery</h4>
            <p>We deliver products quickly across India.</p>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow p-4">
            <h4>Secure Payment</h4>
            <p>100% secure and trusted payment system.</p>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow p-4">
            <h4>Quality Products</h4>
            <p>Only best quality products for our customers.</p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Company;