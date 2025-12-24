import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4"> Contact Us</h1>

      <div className="row g-4">
        {/* Phone Card */}
        <div className="col-md-4">
          <div className="card text-center shadow h-100">
            <div className="card-body">
              <FaPhoneAlt size={40} className="text-primary mb-3" />
              <h5 className="card-title">Phone</h5>
              <p className="card-text">+20 106 061 8915</p>
            </div>
          </div>
        </div>

        {/* Email Card */}
        <div className="col-md-4">
          <div className="card text-center shadow h-100">
            <div className="card-body">
              <FaEnvelope size={40} className="text-success mb-3" />
              <h5 className="card-title">Email</h5>
              <p className="card-text">fawzybb123@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Location Card */}
        <div className="col-md-4">
          <div className="card text-center shadow h-100">
            <div className="card-body">
              <FaMapMarkerAlt size={40} className="text-danger mb-3" />
              <h5 className="card-title">Location</h5>
              <p className="card-text">Cairo, Egypt</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
