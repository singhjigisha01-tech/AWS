import { IoMdCheckmarkCircle } from "react-icons/io";
import { BsMusicNoteList } from "react-icons/bs";
import { BsTranslate } from "react-icons/bs";
import { PiGraduationCapLight } from "react-icons/pi";
import { FaRegThumbsUp } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
function Student() {
   var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true,
    autoplaySpeed:2000,
  };

  return (
    <>
      <h1 id="student">Student Life</h1>
      <hr></hr>
      <h3 id="student-heading">Begin Your Journey with UniquePlus</h3>

      <div className="sutdent-section">
        <div className="student-right">
          <img src={require("../Images/bachelor.jpg")} id="student-img"></img>
        </div>

        <div className="student-contant">
          <h3>Discover Your Path</h3>
          <h1>An Enriching Campus Journey</h1>
          <p>
            Campus life is full of learning, fun, and new experiences. Students
            participate in cultural events, sports, creative activities, and
            educational programs while building friendships, developing skills,
            and creating unforgettable memories.
          </p>
          <div className="check">
            <h4>
              <span>
                <IoMdCheckmarkCircle className="check-ic" />
              </span>
              Diverse student community from 80+ countries
            </h4>
            <h4>
              <span>
                <IoMdCheckmarkCircle className="check-ic" />
              </span>
              Over 200 clubs and organizations available
            </h4>
            <h4>
              <span>
                <IoMdCheckmarkCircle className="check-ic" />
              </span>
              State-of-the-art recreational facilities
            </h4>
          </div>
        </div>
      </div>
      <div className="top-heading">
        <h4 id="student-heading">Get Involved</h4>
      </div>
      <h2 id="sub-heading">Clubs & Student Groups</h2>
      <div className="student-box">
        <div className="student-box1">
          <h1>
            <span>
              <BsMusicNoteList className="student-ic"></BsMusicNoteList>
            </span>
            Arts & Performance
          </h1>
          <p>
            Explore creativity through music, dance, drama and cultural
            activities. Participate in various events and showcase your artistic
            talents.
          </p>
          <span className="student-badge">18+ Events</span>
        </div>
        <div className="student-box1">
          <h1>
            <span>
              <BsTranslate className="student-ic" />
            </span>
            Multicultural Societies
          </h1>
          <p>
            Celebrate diversity by connecting with people from different
            cultures and backgrounds. Participate in cultural festivals,
            traditional events and activities that promote unity and friendship.
          </p>
          <span className="student-badge">22+ Societies</span>
        </div>
        <div className="student-box1">
          <h1>
            <span>
              <PiGraduationCapLight className="student-ic" />
            </span>
            Scholarly Associations
          </h1>
          <p>
            Connect with like-minded students through academic clubs, research
            groups and educational communities. Share knowledge, exchange ideas
            and participate in activities that support learning and academic
            growth.
          </p>
          <span className="student-badge">30+ Chapters</span>
        </div>
        <div className="student-box1">
          <h1>
            <span>
              <FaRegThumbsUp className="student-ic" />
            </span>
           Community Outreach
          </h1>
          <p>
            Make a positive difference in society by participating in volunteer programs, social activities and community service initiatives. Help others, develop leadership skills and contribute to building a better community.
          </p>
          <span className="student-badge">12+ Programs</span>
        </div>
      </div>
      <div className="sport">
          <div className="top-heading">
        <h4 id="student-heading">Stay Activate</h4>
      </div>
      <h2 id="sub-heading">Sports & Recreation Programs</h2>
      </div>
      <div className="img-slider">
            <Slider {...settings}>
            <div>
              <img src={require("../Images/sport1.jpg")} alt="" id="img1" />
            </div>
            <div>
              <img src={require("../Images/sport2.jpg")} alt="" id="img1" />
            </div>
            <div>
              <img src={require("../Images/dance.jpg")} alt="" id="img1" />
            </div>
            <div>
              <img
                src={require("../Images/sport3.jpg")}
                alt=""
                id="img1"
              />
            </div>
            
          </Slider>
      </div>
    </>
  );
}
export default Student;
