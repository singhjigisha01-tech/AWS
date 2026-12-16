
import { Link } from "react-router-dom";
function Header() {

 
  return (
    <>
      <header id="header" className="header">
        <div className="container">
          <div className="flex">
            <Link to="/" className="logo">
              UniquePlus
            </Link>
            <nav class="navbar">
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
                    <Link to="/Event">Events</Link>

                </li>
              </ul>
              
            
            </nav>
              <div className="header-button">
                    <Link to="/Login" className="header-btn">
              Login
            </Link>
            <Link to="/Register" className="header-btn1">
              Register
            </Link>
              </div>
              
          </div>
        </div>
      </header>
      
     
     
    </>
  );
}
export default Header;
