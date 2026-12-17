import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { IoEyeSharp } from "react-icons/io5";
import { VscTarget } from "react-icons/vsc";
import { LiaCertificateSolid } from "react-icons/lia";
import { MdOutlineHorizontalRule } from "react-icons/md";
import { FaRegLightbulb } from "react-icons/fa";
function About() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay:true,
    autoplaySpeed:1000,
  };
  return (
    <>
      <h1 id="about">About</h1>
      <h1 class="his">Our Histroy</h1>
      <hr />
      <section class="section1">
        <div className="about-slider">
          <Slider {...settings}>
            <div>
              <img src={require("../Images/about_us4.jpg")} alt="" id="img1" />
            </div>
            <div>
              <img src={require("../Images/about_us5.jpg")} alt="" id="img1" />
            </div>
            <div>
              <img src={require("../Images/about_us6.jpg")} alt="" id="img1" />
            </div>
            <div>
              <img src={require("../Images/seminar.jpg")} alt="" id="img1" />
            </div>
          </Slider>
        </div>

        <div class="text1">
          <h1>Our Educational Philosophy</h1>

          <h3>
            "Education is the foundation of success, and learning is the journey
            that makes dreams possible."
          </h3>
          <p>
            We believe that every student deserves the opportunity to learn,
            grow, and achieve their full potential. Our Academic Management
            System aims to make education smarter, simpler, and more accessible
            through modern technology. By connecting students, teachers, and
            administrators on one platform, we encourage better communication,
            effective academic management, and a brighter future for everyone.
          </p>
        </div>
      </section>
      <h1 class="his">Our Histroy</h1>
      <hr></hr>
      <section class="about-section2">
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
      <section class="section3">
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
        <div class="mission">
          <VscTarget className="ic2"></VscTarget>

          <h1>Our Mission</h1>
          <p>
            Our mission is to provide a centralized platform that connects
            students, teachers, and administrators. We aim to simplify academic
            activities, improve communication, reduce paperwork, save time, and
            provide a better learning experience.
          </p>
        </div>
      </section>
      <section class="section4">
        <h1>Principles We Stand By</h1>
        <div class="container1">
          <h1>01</h1>
          <h2>Academic Excellence</h2>
          <p>
            Praesent sapien massa convallis a pellentesque nec egestas non nisi
            curabitur.
          </p>
        </div>
        <div class="container2">
          <h1>02</h1>
          <h2>Academic Excellence</h2>
          <p>
            Praesent sapien massa convallis a pellentesque nec egestas non nisi
            curabitur.
          </p>
        </div>
        <div class="container3">
          <h1>03</h1>
          <h2>Academic Excellence</h2>
          <p>
            Praesent sapien massa convallis a pellentesque nec egestas non nisi
            curabitur.
          </p>
        </div>
        <div class="container4">
          <h1>04</h1>
          <h2>Academic Excellence</h2>
          <p>
            Praesent sapien massa convallis a pellentesque nec egestas non nisi
            curabitur.
          </p>
        </div>
      </section>
      <section className="section-leadership">
        <h1 class="his">Leadership</h1>
        <hr></hr>
        <h3 className="leader-h3">
          Empowering students and educators through quality education and
          innovation.
        </h3>
        <div className="leader-image">
          <div>
            <img
              src={require("../Images/leadership.jpg")}
              alt=""
              className="leader-img"
            />
            {/* <img src={require("../Images/leadership.jpg")} className="leader-img"></img> */}
            <div className="leader-btn">
              <div className="leader-btn1">
                <h1 class="number">42+</h1>
                <p class="label">Years Active</p>
              </div>
              <div className="leader-btn1">
                <h1 class="number">150+</h1>
                <p class="label">Academic Programs</p>
              </div>
              <div className="leader-btn1">
                <h1 class="number">98%</h1>
                <p class="label">Student Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="leader-content">
            <h3>
              <MdOutlineHorizontalRule className="ic3"></MdOutlineHorizontalRule>
              ACADEMIC EXCELLENCE & VISION
            </h3>
            <h1>Building a Brighter Future Through Quality Education</h1>
            <p>
              Our Academic Management System is designed to make education more
              organized, accessible, and effective. We provide a better learning
              environment where students can grow, teachers can guide, and
              administrators can manage academic activities easily. Our goal is
              to combine technology and education to create better opportunities
              for everyone.
            </p>
            <div className="Faculty-card">
              <div class="Faculty">
                <LiaCertificateSolid className="Faculty-ic" />
                <h1 className="Faculty-label">Our Faculty</h1>

                <p>
                  To create a modern and innovative educational environment
                  where every student gets equal opportunities to learn, grow,
                  and achieve success.
                </p>
              </div>
              <div className="Faculty">
                <FaRegLightbulb className="Faculty-ic"></FaRegLightbulb>
                <h1 className="">Our Programm</h1>
                <p>
                  Our mission is to provide a centralized platform that connects
                  students, teachers, and administrators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>  
    </>
  );
}
export default About;
