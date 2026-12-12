import React , {useEffect} from 'react'
import './footer.scss'
import video from "../../assets/video2.mp4";
import { FiChevronRight, FiSend } from 'react-icons/fi';
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, } from "react-icons/fa";

// Scroll Animtaion import
import Aos from 'aos';
import 'aos/dist/aos.css'

const Footer = () => {
  
  // Apply Hook for Scroll Animation
    useEffect(()=>{
    Aos.init({duration:2000})
    },[])



  return (
    <section className="footer">
      <div className="videoDiv">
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
            // objectFit: "cover",
          }}
        />
      </div>

      <div className="secContent container">

        <div className="contactDiv flex">

          <div data-aos='fade-up' className="text">
            <small>Keep in touch</small>
            <h2>Travel with us</h2>
          </div>

          <div className="inputDiv flex">
            <input 
            data-aos-delay="200"
            data-aos='fade-up' type="text" placeholder="Enter your email" />

            <button 
            data-aos='fade-up'
            data-aos-delay="400"
            className="btn flex" type="submit">
            Send <FiSend className="icon" />
            </button>
          </div>

        </div>

        <div className="footerCard flex">
          <div className="footerIntro flex">

            <div className="logoDiv">
              <a href="#" className="logo flex">
                <img src="/NLogo.png" alt="Burnitup Logo" />
              </a>
            </div>

            <div 
             data-aos='fade-up'
             className="footerParagraph">
             Burnitup is your trusted travel partner, making every journey memorable with seamless bookings, exciting destinations, reliable services, and unforgettable travel experiences. Explore more, travel freely, and discover the world.
            </div>

            <div data-aos='fade-up' className="footerSocials flex">
                <FaFacebook className="icon"/>
                <FaInstagram className="icon"/>
                <FaLinkedin className="icon"/>
                <FaGithub className='icon' />
            </div>

          </div>


          <div className="footerLinks grid">

            {/* Group One */}

              <div
              data-aos='fade-up'
              className="linkGroup">

                <span className="groupTitle">
                  Explore
                </span>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Destinations
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Packages
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Popular Trips
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Weekend
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Travel Guides
                </li>

              </div>

            {/* Group Two */}

              <div
              data-aos-delay="100"
              data-aos='fade-up'
              className="linkGroup">

                <span className="groupTitle">
                  Our Services
                </span>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Bookings
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Car Rentals
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Rooms
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Hotels
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Custom Trips
                </li>

              </div>



            {/* Group Three */}

              <div
              data-aos-delay="200"
              data-aos='fade-up'
              className="linkGroup">

                <span className="groupTitle">
                  Support
                </span>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  About Us
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Contact Us
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  FAQs
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Privacy Policy
                </li>

                <li className="footerList flex">
                  <FiChevronRight className='icon' />
                  Help
                </li>

              </div>
              
          </div>

          <div className="footerDiv flex">
            <small> Burnitup @2026 Copyright</small>
          </div>



        </div>
      </div>
    </section>
  );
}

export default Footer
