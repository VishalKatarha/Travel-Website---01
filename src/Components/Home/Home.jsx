import React ,{useEffect} from "react";
import "./home.scss";
import video from "../../assets/video.mp4";
import { GrLocation } from "react-icons/gr";
import { FaFacebook, FaFilter, FaInstagram, FaLinkedin, FaList } from "react-icons/fa";
import { TbApps } from "react-icons/tb";

// Scroll Animtaion import
import Aos from 'aos';
import 'aos/dist/aos.css'

const Home = () => {


// Apply Hook for Scroll Animation
  useEffect(()=>{
  Aos.init({duration:2000})
  },[])


  return (
    <section className="home">
      <div className="overlay"></div>

      {/* <img src="heroimg.jpg" alt="" /> */}
      <video
        src={video}
        autoPlay
        loop
        muted
        playsInline
        controls
        style={{
          width: "100%",
          height: "100vh",
          objectFit: "cover",
        }}
      />

      <div className="homeContent container">
        <div className="textDiv">

          <span data-aos='fade-up' className="smallText">Our Packages</span>

          <h1
           data-aos='fade-up' className="homeTitle">Search your Holiday</h1>

          <div
          data-aos-delay="200"
          data-aos='fade-up' className="cardDiv grid">

            <div
             className="destinationInput">
              <label htmlFor="city">Search your destination:</label>
              <div className="input flex">
                <input type="text" placeholder="Enter name here...." />
                <GrLocation className="icon" />
              </div>
            </div>

            <div className="dateInput">
              <label htmlFor="date">Select your date:</label>
              <div className="input flex">
                <input type="date" />
              </div>
            </div>

            <div className="priceInput">
              <div className="label_total flex">
                <label htmlFor="price">Max Price: </label>
                <h3 className="total"> Rs.50,000</h3>
              </div>
              <div className="input flex">
                <input type="range" max="5000" min="1000" />
              </div>
            </div>

            <div className="searchOptions flex">
              <FaFilter className="icon" />
              <span>More Filters</span>
            </div>
            
          </div>
        </div>

        <div
        data-aos-delay="400"
        data-aos='fade-up' className="homeFooterIcons flex">

          <div className="rightIcons">
            <FaFacebook className="icon"/>
            <FaInstagram className="icon"/>
            <FaLinkedin className="icon"/>
          </div>

          <div className="leftIcons">
            <FaList className="icon"/>
            <TbApps className="icon"/>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Home;
