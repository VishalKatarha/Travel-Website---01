import React ,{useEffect} from 'react'
import './main.scss';
import img from '../../assets/img1.jpg';
import img2 from '../../assets/img2.jpg';
import img3 from '../../assets/img3.jpg';
import img4 from '../../assets/img4.jpg';
import img5 from '../../assets/img5.jpg';
import img6 from '../../assets/img6.jpg';
import img7 from '../../assets/img7.jpg';
import img8 from '../../assets/img8.jpg';
import img9 from '../../assets/img9.jpg';
import img10 from '../../assets/img10.jpg';
import { HiOutlineClipboardCheck, HiOutlineLocationMarker } from 'react-icons/hi';

// Scroll Animtaion import
import Aos from 'aos';
import 'aos/dist/aos.css'

// Map method data

const Data = [
  {
    id: 1,
    imgSrc: img,
    destTitle: 'Manali',
    location: 'Himachal Pradesh, India',
    grade: 'MOUNTAIN ADVENTURE',
    fees: '₹12,999',
    description: 'Explore the beautiful mountains of Manali with scenic valleys, snow activities, adventure sports and comfortable hotel stays.'
  },
  {
    id: 2,
    imgSrc: img2,
    destTitle: 'Goa',
    location: 'Goa, India',
    grade: 'BEACH GETAWAY',
    fees: '₹9,999',
    description: 'Enjoy Goa’s beautiful beaches, vibrant nightlife, water sports, beachside cafes and relaxing coastal experiences.'
  },
  {
    id: 3,
    imgSrc: img3,
    destTitle: 'Jaipur',
    location: 'Rajasthan, India',
    grade: 'CULTURAL EXPLORATION',
    fees: '₹7,499',
    description: 'Discover royal palaces, historic forts, traditional markets and the rich cultural heritage of the Pink City.'
  },
  {
    id: 4,
    imgSrc: img4,
    destTitle: 'Kashmir',
    location: 'Jammu & Kashmir, India',
    grade: 'NATURE RETREAT',
    fees: '₹18,999',
    description: 'Experience breathtaking valleys, peaceful lakes, snow-covered mountains and unforgettable houseboat stays.'
  },
  {
    id: 5,
    imgSrc: img5,
    destTitle: 'Kerala',
    location: 'Kerala, India',
    grade: 'TROPICAL ESCAPE',
    fees: '₹14,999',
    description: 'Explore lush tea plantations, beautiful backwaters, peaceful beaches and traditional Kerala hospitality.'
  },
  {
    id: 6,
    imgSrc: img6,
    destTitle: 'Rishikesh',
    location: 'Uttarakhand, India',
    grade: 'ADVENTURE JOURNEY',
    fees: '₹6,999',
    description: 'Enjoy river rafting, camping, mountain views, yoga experiences and thrilling outdoor adventures in Rishikesh.'
  },
  {
    id: 7,
    imgSrc: img7,
    destTitle: 'Udaipur',
    location: 'Rajasthan, India',
    grade: 'ROYAL GETAWAY',
    fees: '₹8,999',
    description: 'Experience royal architecture, beautiful lakes, luxury heritage hotels and romantic sunset views in the City of Lakes.'
  },
  {
    id: 8,
    imgSrc: img8,
    destTitle: 'Darjeeling',
    location: 'West Bengal, India',
    grade: 'HILL STATION RETREAT',
    fees: '₹13,499',
    description: 'Enjoy breathtaking Himalayan views, scenic toy train rides, peaceful tea gardens and refreshing mountain weather.'
  },
  // {
  //   id: 9,
  //   imgSrc: img9,
  //   destTitle: 'Andaman',
  //   location: 'Andaman & Nicobar Islands, India',
  //   grade: 'ISLAND ADVENTURE',
  //   fees: '₹24,999',
  //   description: 'Discover crystal-clear waters, tropical islands, scuba diving, snorkeling and beautiful white sandy beaches.'
  // },
  {
    id: 10,
    imgSrc: img10,
    destTitle: 'Varanasi',
    location: 'Uttar Pradesh, India',
    grade: 'SPIRITUAL JOURNEY',
    fees: '₹5,999',
    description: 'Experience the spiritual beauty of Varanasi through ancient temples, sacred ghats, Ganga Aarti and traditional culture.'
  }
];

const Main = () => {

  
  // Apply Hook for Scroll Animation
  useEffect(()=>{
    Aos.init({duration:2000})
  },[])


  return (
    <section className='main container section'>

        <div className="secTitle">
          <h3 
            data-aos='fade-right'
            className="title">
            Most visited destinations
          </h3>
        </div>

        <div className="secContent grid">

        {
         Data.map(
          ({id, imgSrc,destTitle,location,grade,fees,description})=>{
            return(
              <div key={id} 
              data-aos='fade-up'
              className="singleDestination">

                <div className="imageDiv">
                  <img src={imgSrc} alt={destTitle} />
                </div>

                <div className="cardInfo">

                    <h4 className="destTitle">
                      {destTitle}
                    </h4>

                    <span className="continent flex">
                      <HiOutlineLocationMarker className='icon' />
                      <span className='name'>
                        {location}
                      </span>
                    </span>

                    <div className="fees flex">

                      <div className="grade">
                        <span>{grade}
                          <small>+1</small>
                        </span>
                      </div>

                      <div className="price">
                        <h5>{fees}</h5>
                      </div>

                    </div>

                   <div className="desc">
                    <p>{description}</p>
                    </div> 

                  <button className='btn flex'>
                    Details
                    <HiOutlineClipboardCheck 
                    className='icon'
                    />
                  </button>

                </div>

              </div>
            )

          })
        }
        
        </div>
    </section>
  )
}

export default Main
