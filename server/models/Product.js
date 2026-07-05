import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    // Human-friendly slug-style id, e.g. 'feat-1', 'latest-3' — kept for
    // compatibility with the existing frontend product cards/links.
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    bulkPrice: { type: Number, min: 0 },
    badge: { type: String, default: null },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    description: { type: String, default: '' },
    image: { type: String, required: true },
    bg: { type: String, default: '#f5f5f5' },

    category: { type: String, required: true, index: true },
    gender: { type: String, enum: ['men', 'women', 'unisex'], required: true, index: true },

    onSale: { type: Boolean, default: false },
    salePrice: { type: Number, min: 0 },

    pool: { type: String, enum: ['featured', 'latest'], default: 'latest' },

    stock: { type: Number, default: 100, min: 0 },
  },
  { timestamps: true },
)

productSchema.index({ name: 'text', description: 'text' })

const Product = mongoose.model('Product', productSchema)

export default Product
