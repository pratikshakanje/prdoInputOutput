import { Iprod } from "../model/prodInteface";

export let productArr: Iprod[] = [
  {
    id: "1",
    name: 'Apple iPhone 15',
    description: 'The Apple iPhone 15 features an advanced camera, A16 Bionic chip and Dynamic Island.',
    price: 69999,
    category: 'Mobile',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0n6Evov3tTAW3sHmRoJ2Uo9KKlIkeVeNuMykhGb5GjQ&s=10',
    isAvailable: true
  },
  {
    id: "2",
    name: 'Samsung Galaxy S24',
    description: 'The Samsung Galaxy S24 offers excellent performance, AI features and a powerful camera.',
    price: 74999,
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
    isAvailable: true
  },
  {
    id: "3",
    name: 'Dell Inspiron 15',
    description: 'The Dell Inspiron 15 is suitable for office work, coding and everyday tasks.',
    price: 55999,
    category: 'Laptop',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    isAvailable: false
  },
  {
    id: "4",
    name: 'Sony Headphones',
    description: 'Sony headphones provide high-quality sound and noise cancellation.',
    price: 9999,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    isAvailable: true
  },
  {
    id: "5",
    name: 'Apple iPad 10th Gen',
    description: 'Apple iPad is useful for entertainment, studying and productivity.',
    price: 34999,
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    isAvailable: true
  }
];