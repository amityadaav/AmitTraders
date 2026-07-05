import dotenv from 'dotenv'
import connectDB from '../config/Db.js'
import User from '../models/User.js'
import Product from '../models/Product.js'

dotenv.config()

const sampleProducts = [
  {
    slug: 'feat-1',
    name: 'Classic Runner',
    price: 79.99,
    bulkPrice: 59.99,
    badge: 'Bestseller',
    rating: 4.5,
    description: 'A lightweight everyday running shoe built for comfort and speed.',
    image: 'https://via.placeholder.com/400x400.png?text=Classic+Runner',
    category: 'running',
    gender: 'unisex',
    pool: 'featured',
    stock: 150,
  },
  {
    slug: 'feat-2',
    name: 'Trail Blazer',
    price: 94.99,
    bulkPrice: 74.99,
    badge: 'New',
    rating: 4.7,
    description: 'Rugged grip and ankle support for off-road adventures.',
    image: 'https://via.placeholder.com/400x400.png?text=Trail+Blazer',
    category: 'hiking',
    gender: 'men',
    pool: 'featured',
    stock: 90,
  },
  {
    slug: 'latest-1',
    name: 'Urban Sneaker',
    price: 64.99,
    bulkPrice: 49.99,
    rating: 4.2,
    description: 'Street style sneaker for daily wear, breathable mesh upper.',
    image: 'https://via.placeholder.com/400x400.png?text=Urban+Sneaker',
    category: 'casual',
    gender: 'men',
    pool: 'latest',
    stock: 200,
  },
  {
    slug: 'latest-2',
    name: 'Studio Flex',
    price: 54.99,
    bulkPrice: 39.99,
    rating: 4.4,
    description: 'Flexible sole designed for training and studio workouts.',
    image: 'https://via.placeholder.com/400x400.png?text=Studio+Flex',
    category: 'training',
    gender: 'women',
    pool: 'latest',
    onSale: true,
    salePrice: 44.99,
    stock: 120,
  },
]

const seedData = async () => {
  try {
    await connectDB()

    await Product.deleteMany()
    await Product.insertMany(sampleProducts)

    const adminExists = await User.findOne({ email: 'admin@example.com' })
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@example.com',
        password: 'admin123', // hashed automatically by the User model's pre-save hook
        role: 'admin',
      })
      console.log('Admin user created: admin@example.com / admin123')
    } else {
      console.log('Admin user already exists, skipped')
    }

    console.log('Data seeded successfully')
    process.exit()
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`)
    process.exit(1)
  }
}

const destroyData = async () => {
  try {
    await connectDB()
    await Product.deleteMany()
    await User.deleteMany()
    console.log('Data destroyed')
    process.exit()
  } catch (error) {
    console.error(`Error destroying data: ${error.message}`)
    process.exit(1)
  }
}

if (process.argv[2] === '-d') {
  destroyData()
} else {
  seedData()
}
