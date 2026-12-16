import { Link } from "react-router-dom";
function Footer()
{
    return(
        <>
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-box">
          <h2>UniPulse</h2>
          <p>21-A, Adajan, Surat</p>
          <p>Phone: +91 7654786543</p>
          <p>Email: admin@gmail.com</p>
        </div>

        <div class="footer-box">
          <h3>Useful Links</h3>
          <ul>
            <li>
                           <Link to="/">Home</Link>
                           </li>
                           <li>
                                 <Link to="/About">About</Link>
           
                           </li>
                           <li>
                             <Link to="/Student">Student Life</Link>
                           </li>
                           <li>
                               <Link to="/Contact">Contact</Link>
           
                           </li>
                              <li>
                               <Link to="/Event">Event</Link>
                           
                           </li>
                         
          </ul>
        </div>

        <div class="footer-box">
          <h3>About UniPulse</h3>
          <p>UniPulse is a Academic where student learn new things</p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2026 UniPulse. All Rights Reserved.</p>
      </div>
    </footer>
        </>
    )
}
export default Footer;