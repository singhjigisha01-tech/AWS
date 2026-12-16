import { MdLocationPin } from "react-icons/md";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { MdOutlineAccessTimeFilled } from "react-icons/md";
import { FaInstagram } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
function Contact() {
  return (
    <>
      <h1>Contact</h1>
      <div className="contact-section">
        <h1>Contact</h1>
      </div>
      <div className="contact-card">
        <div className="card-1">
          <MdLocationPin className="contact-ic"></MdLocationPin>
          <h3>Our Campus</h3>
          <p>
            123, University Road, Near Science City, Vesu, Surat, Gujarat -
            395007.
          </p>
        </div>
        <div className="card-1">
          <MdEmail className="contact-ic"></MdEmail>
          <h3>Email Us</h3>
          <p>hr@gmail.com</p>
        </div>
        <div className="card-1">
          <FaPhone className="contact-ic"></FaPhone>
          <h3>Phone Line</h3>
          <p>+91 7658453425</p>
        </div>
        <div className="card-1">
          <MdOutlineAccessTimeFilled className="contact-ic" />
          <h3>Office Hours</h3>
          <p>Mon - Fri: 8AM to 5PM</p>
        </div>
      </div>
      <div className="form-section">
        <div className="conatct-image">
         <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29759.049234362265!2d72.77584042976946!3d21.19687961416407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04c351ceae251%3A0x1d35b30f855a2c36!2sAdajan%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1797406393810!5m2!1sen!2sin" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
          <h2 className="tag">
            {" "}
            Contact Us With
            <span>
              <FaInstagram className="icon1"></FaInstagram>
              <FaFacebook className="icon2"></FaFacebook>
              <FaLinkedin className="icon3"></FaLinkedin>
              <FaXTwitter className="icon4"></FaXTwitter>
            </span>
          </h2>
        </div>
        <form className="contact-form">
          <h1>Send Message</h1>
          <h3>Full Name</h3>
          <input type="text" placeholder="Enter your Full Name"></input>
          <h3>Email</h3>
          <input type="email" placeholder="Enatr Email"></input>
          <h3>Subject</h3>
          <input type="text" placeholder="Enter Subject"></input>
          <h3>Your Message</h3>
          <textarea placeholder="Your Message" id="msg"></textarea>
          <button type="submit" className="btn-submit">
            Submit
          </button>
        </form>
      </div>
    </>
  );
}
export default Contact;
