import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { BsBookFill } from "react-icons/bs";
import { MdComputer } from "react-icons/md";
import { BsPeopleFill } from "react-icons/bs";
import { IoEyeSharp } from "react-icons/io5";
import { VscTarget } from "react-icons/vsc";
import { FaUsers } from "react-icons/fa";
import { FaTrophy } from "react-icons/fa";
import { MdOutlineAccessTimeFilled } from "react-icons/md";
function Home() {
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
      <section className="section1">
        <div className="text1">
          <h1>Empowering Minds, Shaping Tomorrow's Leaders</h1>

          <p>
            Welcome to UniquePlus! We provide quality education, modern learning
            facilities and opportunities to help students build a successful
            future.
          </p>

          <a href="./Home.jsx" className="btn-apply">
            Begin Your Journey
          </a>
          <a href="./Home.jsx" className="btn-tour">
            {" "}
            Virtual Campus Tour
          </a>
        </div>
        <div className="img1">
          <Slider {...settings}>
            <div>
              <img src={require("../Images/home.jpg")} alt="" id="img1" />
            </div>
            <div>
              <img src={require("../Images/about.avif")} alt="" id="img1" />
            </div>
            <div>
              <img src={require("../Images/img1.jpg")} alt="" id="img1" />
            </div>
            <div>
              <img
                src={require("../Images/studentlife.jpg")}
                alt=""
                id="img1"
              />
            </div>
            <div>
              <img src={require("../Images/about_us.jpg")} alt="" id="img1" />
            </div>
          </Slider>
        </div>
      </section>
      <div className="section2">
        <div class="box-1">
          <div>
            <BsBookFill className="ic"></BsBookFill>
          </div>

          <h3>Innovative Curriculum</h3>
          <p>
            Maecenas eget lacus id tortor facilisis tincidunt. Donec gravida
            risus at sollicitudin luctus vitae nulla.
          </p>
        </div>

        <div className="box-2">
          <MdComputer className="ic"></MdComputer>
          <h3>State-of-the-Art Facilities</h3>
          <p>
            Maecenas eget lacus id tortor facilisis tincidunt. Donec gravida
            risus at sollicitudin luctus vitae nulla.
          </p>
        </div>
        <div className="box-3">
          <BsPeopleFill className="ic"></BsPeopleFill>
          <h3>Distinguished Faculty</h3>
          <p>
            Maecenas eget lacus id tortor facilisis tincidunt. Donec gravida
            risus at sollicitudin luctus vitae nulla.
          </p>
        </div>
      </div>
      <section className="about-section">
        <div className="about-image">
          <Slider {...settings}>
            <div>
              <img src={require("../Images/about.avif")} alt="" />
            </div>
            <div>
              <img src={require("../Images/about_us2.jpg")} alt="" />
            </div>
            <div>
              <img src={require("../Images/about_us3.jpg")} alt="" />
            </div>
          </Slider>
        </div>

        <div className="about-content">
          <div className="small-heading">
            <span></span>
            <h4>WHO WE ARE</h4>
          </div>

          <h1>Shaping Futures Through Knowledge & Discovery</h1>

          <p className="about-description">
            Welcome to UniPulse! We are committed to providing quality
            education, innovative learning experiences and modern academic
            facilities. Our goal is to empower students with knowledge, skills
            and opportunities to build a successful future.
          </p>

          <div class="vission">
            <IoEyeSharp className="ic2"></IoEyeSharp>
            <h1>Our Vission</h1>
            <p>
              To create a modern and innovative educational environment where
              every student gets equal opportunities to learn, grow, and achieve
              success. We aim to make academic management easier, smarter, and
              more effective through technology.
            </p>
          </div>
          <div className="mission">
            <VscTarget className="ic2"></VscTarget>
            <h1>Our Mission</h1>
            <p>
              Our mission is to provide a centralized platform that connects
              students, teachers, and administrators. We aim to simplify
              academic activities, improve communication, reduce paperwork, save
              time, and provide a better learning experience.
            </p>
          </div>
        </div>
      </section>
      <h1 class="his">Our Histroy</h1>
      <hr></hr>
      <section class="section3">
        <div class="box-1">
          <h1>1965</h1>
          <h2>Foundation Laid</h2>
          <p>
            Our journey began with a vision to provide quality education and
            build a strong foundation for future generations.
          </p>
        </div>
        <div class="box-2">
          <h1>1982</h1>
          <h2>Campus Expansion</h2>
          <p>
            Expanded our campus with modern facilities, better classrooms and
            improved learning environments.
          </p>
        </div>
        <div class="box-3">
          <h1>1998</h1>
          <h2>Research Pioneer</h2>
          <p>
            Encouraged innovation, research and academic excellence to develop
            creative and skilled students.
          </p>
        </div>
        <div class="box-4">
          <h1>2010</h1>
          <h2>Global Recognition</h2>
          <p>
            Achieved new milestones through quality education, student success
            and academic development.
          </p>
        </div>
      </section>
      <section class="section4-home">
        <h1 class="heading">Featured Programs</h1>

        <hr></hr>
        <div class="feature">
          <div class="image1">
            <img src={require('../Images/event.jpg')} alt=""></img>
          </div>
          <div class="contant">
            <h3>Featured Program</h3>
            <h1>Computer Science & Innovation</h1>
            <p>
              Quis autem vel eum iure reprehenderit qui in ea voluptate velit
              esse qu am nihil molestiae consequatur, vel illum qui dolorem eum
              fugiat quo voluptas nulla pariatur.
            </p>
            <div class="btn">
              <p class="title1">
                <span>
                  <FaTrophy className="ic3"></FaTrophy>
                </span>
                620+ Enrolled
              </p>
              <p class="title1">
                <span>
                 <FaUsers className="ic3"></FaUsers>
                </span>
                98% Placement
              </p>
              <p class="title1">
                <span>
                  <MdOutlineAccessTimeFilled className="ic3"/>
                </span>
                4 Years
              </p>
            </div>
          </div>
       
        </div>
      </section>

      <section className="section5">
           <div className="flex">
            <div className="card">
               <div className="image1">
                   <img src={require("../Images/master.jpg")} alt="" />
                   
               </div>
               <div className="content">
        <p className="master">Master's Degree</p>
        <p>Strategic Leadership</p>
        <p>Advanced computer applications, programming, software development, and database management.</p>
               </div>
        
            </div>
            <div className="card1">
                    <div className="image1">
                   <img src={require("../Images/certificate.jpg")} alt="" />
               </div>
                <div className="content">
        <p className="master">Certificate</p>
        <p>Media & Communications</p>
        <p>We proudly celebrate the hard work, dedication,
           and success of our students. Our certificate distribution ceremony recognizes the academic achievements of graduates who have successfully completed their degree program.</p>
               </div>
              
            </div>
            <div className="card2">
                 <div className="image1">
                   <img src={require("../Images/bachelor.jpg")} alt="" />
               </div>
               <div className="content">
                   <p className="master">Bachelor's Degree</p>
                   <p>Biomedical Research</p>
                   <p>
                    We celebrate our students' hard work and success as they receive their Bachelor's Degree certificates, marking an important milestone in their academic journey.
                   </p>
               </div>
              
        
            </div>
            <div className="card3">
                 <div className="image1">
                   <img src={require("../Images/bachelor1.jpg")} alt="" />
               </div>
                 <div className="content">
                   <p className="master">Bachelor's Degree</p>
                   <p>Visual & Performing Arts</p>
                   <p>
                    We celebrate our students' hard work and success as they receive their Bachelor's Degree certificates, marking an important milestone in their academic journey.
                   </p>
               </div>
            </div>
           </div>
      </section>
    </>
  );
}
export default Home;
