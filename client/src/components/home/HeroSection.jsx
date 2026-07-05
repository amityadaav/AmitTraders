// import { FaArrowRight, FaChevronLeft } from 'react-icons/fa'
// import './HeroSection.css'

// const HeroSection = () => {
//   return (
//     <section className="hero">
//       <div className="container hero-grid">
//         <div
//           className="hero-banner hero-banner-main"
//           style={{
//             backgroundImage:
//               "url('https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop')",
//           }}
//         >
//           <div className="hero-banner-content">
//             <h1>
//               Stylish shoes
//               <br />
//               for Women
//             </h1>
//             <a href="/women" className="hero-link">
//               SHOP NOW <FaArrowRight />
//             </a>
//           </div>
//         </div>

//         <div className="hero-side">
//           <div className="hero-banner hero-banner-small hero-banner-red">
//             <div className="hero-banner-content">
//               <h2>Sports Wear</h2>
//               <a href="/shop" className="hero-link hero-link-light">
//                 SHOP NOW <FaArrowRight />
//               </a>
//             </div>
//           </div>

//           <div className="hero-banner hero-banner-small hero-banner-orange">
//             <div className="hero-banner-content">
//               <h2>
//                 Fashion
//                 <br />
//                 Shoes
//               </h2>
//               <a href="/shop" className="hero-link hero-link-light">
//                 SHOP NOW <FaArrowRight />
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>

//       <button className="hero-slider-arrow" aria-label="Previous slide">
//         <FaChevronLeft />
//       </button>
//     </section>
//   )
// }

// // export default HeroSection
// import { useState, useEffect, useCallback } from 'react'
// import { Link } from 'react-router-dom'
// import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
// import './HeroSection.css'

// const SLIDE_INTERVAL = 3000 // ms

// const heroSlides = [
//   'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop',
//   'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
//   'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop',
// ]

// const HeroSection = () => {
//   const [current, setCurrent] = useState(0)

//   const goToPrev = useCallback((e) => {
//     e.preventDefault()
//     e.stopPropagation()
//     setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
//   }, [])

//   const goToNext = useCallback((e) => {
//     e?.preventDefault?.()
//     e?.stopPropagation?.()
//     setCurrent((prev) => (prev + 1) % heroSlides.length)
//   }, [])

//   // Auto-slide every 3 seconds
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % heroSlides.length)
//     }, SLIDE_INTERVAL)
//     return () => clearInterval(timer)
//   }, [])

//   return (
//     <section className="hero">
//       <div className="container hero-grid">
//         <Link to="/women" className="hero-banner hero-banner-main">
//           {heroSlides.map((img, i) => (
//             <div
//               key={img}
//               className="hero-banner-slide"
//               style={{
//                 backgroundImage: `url('${img}')`,
//                 opacity: i === current ? 1 : 0,
//               }}
//             />
//           ))}

//           <div className="hero-banner-content">
//             <h1>
//               Stylish shoes
//               <br />
//               for Women
//             </h1>
//             <span className="hero-link">
//               SHOP NOW <FaArrowRight />
//             </span>
//           </div>

//           <div className="hero-banner-dots">
//             {heroSlides.map((img, i) => (
//               <span
//                 key={img}
//                 className={`hero-banner-dot ${i === current ? 'active' : ''}`}
//               />
//             ))}
//           </div>
//         </Link>

//         <div className="hero-side">
//           <Link to="/shop" className="hero-banner hero-banner-small hero-banner-red">
//             <div className="hero-banner-content">
//               <h2>Sports Wear</h2>
//               <span className="hero-link hero-link-light">
//                 SHOP NOW <FaArrowRight />
//               </span>
//             </div>
//           </Link>

//           <Link to="/shop" className="hero-banner hero-banner-small hero-banner-orange">
//             <div className="hero-banner-content">
//               <h2>
//                 Fashion
//                 <br />
//                 Shoes
//               </h2>
//               <span className="hero-link hero-link-light">
//                 SHOP NOW <FaArrowRight />
//               </span>
//             </div>
//           </Link>
//         </div>
//       </div>

//       <button className="hero-slider-arrow hero-slider-arrow-left" aria-label="Previous slide" onClick={goToPrev}>
//         <FaChevronLeft />
//       </button>
//       <button className="hero-slider-arrow hero-slider-arrow-right" aria-label="Next slide" onClick={goToNext}>
//         <FaChevronRight />
//       </button>
//     </section>
//   )
// }

// export default HeroSection

import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import './HeroSection.css'

const SLIDE_INTERVAL = 3000 // ms

const heroSlides = [
  'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop',
]

const HeroSection = () => {
  const [current, setCurrent] = useState(0)

  const goToPrev = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }, [])

  const goToNext = useCallback((e) => {
    e?.preventDefault?.()
    e?.stopPropagation?.()
    setCurrent((prev) => (prev + 1) % heroSlides.length)
  }, [])

  // Auto-slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length)
    }, SLIDE_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="hero">
      <div className="container hero-grid">
        <Link to="/women" className="hero-banner hero-banner-main">
          {heroSlides.map((img, i) => (
            <div
              key={img}
              className="hero-banner-slide"
              style={{
                backgroundImage: `url('${img}')`,
                opacity: i === current ? 1 : 0,
              }}
            />
          ))}

          <div className="hero-banner-content">
            <h1>
              Stylish shoes
              <br />
              for Women
            </h1>
            <span className="hero-link">
              SHOP NOW <FaArrowRight />
            </span>
          </div>

          <div className="hero-banner-dots">
            {heroSlides.map((img, i) => (
              <span
                key={img}
                className={`hero-banner-dot ${i === current ? 'active' : ''}`}
              />
            ))}
          </div>
        </Link>

        <div className="hero-side">
          <Link
            to="/shop"
            className="hero-banner hero-banner-small hero-banner-red"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop')",
            }}
          >
            <div className="hero-banner-overlay" />
            <div className="hero-banner-content">
              <h2>Sports Wear</h2>
              <span className="hero-link hero-link-light">
                SHOP NOW <FaArrowRight />
              </span>
            </div>
          </Link>

          <Link
            to="/shop"
            className="hero-banner hero-banner-small hero-banner-orange"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format&fit=crop')",
            }}
          >
            <div className="hero-banner-overlay" />
            <div className="hero-banner-content">
              <h2>
                Fashion
                <br />
                Shoes
              </h2>
              <span className="hero-link hero-link-light">
                SHOP NOW <FaArrowRight />
              </span>
            </div>
          </Link>
        </div>
      </div>
{/* 
      <button className="hero-slider-arrow hero-slider-arrow-left" aria-label="Previous slide" onClick={goToPrev}>
        <FaChevronLeft />
      </button>
      <button className="hero-slider-arrow hero-slider-arrow-right" aria-label="Next slide" onClick={goToNext}>
        <FaChevronRight />
      </button> */}
      
    </section>
  )
}

export default HeroSection