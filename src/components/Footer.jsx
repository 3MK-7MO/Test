 
export default function Footer() {
  return (
 <>
<footer style={{marginTop:"200px"}}  className="bg-dark text-light pt-5">
  <div className="container">
    <div className="row">

      {/* <!-- Brand --> */}
      <div className="col-md-4 mb-4">
        <h5 className="fw-bold">YourBrand</h5>
        <p className="text-muted">
          Building modern and scalable web applications with clean UI and great user experience.
        </p>
      </div>

      {/* <!-- Links --> */}
      <div className="col-md-2 mb-4">
        <h6 className="fw-semibold">Company</h6>
        <ul className="list-unstyled">
          <li><a href="#" className="text-muted text-decoration-none">About</a></li>
          <li><a href="#" className="text-muted text-decoration-none">Services</a></li>
          <li><a href="#" className="text-muted text-decoration-none">Careers</a></li>
        </ul>
      </div>

      {/* <!-- Support --> */}
      <div className="col-md-3 mb-4">
        <h6 className="fw-semibold">Support</h6>
        <ul className="list-unstyled">
          <li><a href="#" className="text-muted text-decoration-none">Help Center</a></li>
          <li><a href="#" className="text-muted text-decoration-none">Privacy Policy</a></li>
          <li><a href="#" className="text-muted text-decoration-none">Terms & Conditions</a></li>
        </ul>
      </div>

      {/* <!-- Social --> */}
      <div className="col-md-3 mb-4">
        <h6 className="fw-semibold">Follow Us</h6>
        <div className="d-flex gap-3">
          <a href="#" className="text-light fs-5"><i className="bi bi-facebook"></i></a>
          <a href="#" className="text-light fs-5"><i className="bi bi-twitter"></i></a>
          <a href="#" className="text-light fs-5"><i className="bi bi-linkedin"></i></a>
          <a href="#" className="text-light fs-5"><i className="bi bi-github"></i></a>
        </div>
      </div>

    </div>

    <hr className="border-secondary" />

    <div className="text-center pb-3">
      <small className="text-muted">
        © 2025 YourBrand. All rights reserved.
      </small>
    </div>
  </div>
</footer>
 
 
 
 </>  )
}
