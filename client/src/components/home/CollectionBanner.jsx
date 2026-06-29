import { FaArrowRight } from 'react-icons/fa'
import './CollectionBanner.css'

const COLLECTIONS = [
  {
    id: 'minimal',
    title: 'Minimal Collection',
    image:
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1000&auto=format&fit=crop',
    bg: 'linear-gradient(135deg, #e7e7ef 0%, #cfd0db 100%)',
    link: '/shop?collection=minimal',
  },
  {
    id: 'sneakers',
    title: 'Sneakers Collection',
    image:
      'https://images.unsplash.com/photo-1597248881519-db089d3744a5?q=80&w=1000&auto=format&fit=crop',
    bg: 'linear-gradient(135deg, #b6e825 0%, #79c105 100%)',
    link: '/shop?collection=sneakers',
  },
]

const CollectionBanner = () => {
  return (
    <section className="collection container">
      <div className="collection-grid">
        {COLLECTIONS.map((item) => (
          <div
            className="collection-card"
            key={item.id}
            style={{ background: item.bg }}
          >
            <img src={item.image} alt={item.title} className="collection-img" />
            <div className="collection-content">
              <h3>{item.title}</h3>
              <a href={item.link} className="collection-link">
                SHOP NOW <FaArrowRight />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CollectionBanner
