import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5">
      <div className="container py-4">

        {/* Row 1 - Brief Explanation */}
        <div className="row mb-4">
          <div className="col text-center">
            <h5>About Us</h5>
            <p>
              We are committed to delivering quality services and building
              strong relationships with our users. Reach out to us anytime!
            </p>
          </div>
        </div>

        {/* Row 2 - Contact Form */}
        <div className="row mb-4">
          <div className="col-md-6 mx-auto">
            <h5 className="text-center">Contact Us</h5>
            <form>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Your message"
                ></textarea>
              </div>

              <div className="text-center">
                <button className="btn btn-primary">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Row 3 - Social Apps */}
        <div className="row border-top pt-3">
          <div className="col text-center">
            <a href="#" className="text-light me-3">Facebook</a>
            <a href="#" className="text-light me-3">WhatsApp</a>
            <a href="#" className="text-light">X (Twitter)</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;