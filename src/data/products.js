const baseUrl = import.meta.env.BASE_URL;

const products = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    category: "Smartphones",
    price: 1199,
    image: `${baseUrl}images/iphone-16-pro/iphone-16-pro-1000.webp`,
    imageSrcSet: `${baseUrl}images/iphone-16-pro/iphone-16-pro-640.webp 640w, ${baseUrl}images/iphone-16-pro/iphone-16-pro-1000.webp 1000w`,
    description:
      "Experience powerful performance, advanced photography and a premium design with the iPhone 16 Pro.",
    features: [
      "Advanced camera system",
      "High-performance processor",
      "Premium titanium design",
      "Super Retina XDR display",
    ],
  },
  {
    id: 2,
    name: "MacBook Air M3",
    category: "Laptops",
    price: 1099,
    image: `${baseUrl}images/mackbook-pro/macbook-air-m3-1000.webp`,
    imageSrcSet: `${baseUrl}images/mackbook-pro/macbook-air-m3-640.webp 640w, ${baseUrl}images/mackbook-pro/macbook-air-m3-1000.webp 1000w`,
    description:
      "A lightweight and powerful laptop designed for productivity, creativity and everyday use.",
    features: [
      "Apple M3 chip",
      "Lightweight design",
      "High-resolution display",
      "All-day battery life",
    ],
  },
  {
    id: 3,
    name: "AirPods Pro",
    category: "Audio",
    price: 249,
    image: `${baseUrl}images/airpods-pro/airpods-pro-1000.webp`,
    imageSrcSet: `${baseUrl}images/airpods-pro/airpods-pro-640.webp 640w, ${baseUrl}images/airpods-pro/airpods-pro-1000.webp 1000w`,
    description:
      "Enjoy an immersive listening experience with advanced noise cancellation and high-quality audio.",
    features: [
      "Active Noise Cancellation",
      "Transparency mode",
      "Wireless charging case",
      "Comfortable in-ear design",
    ],
  },
  {
    id: 4,
    name: "Wireless Mouse",
    category: "Accessories",
    price: 79,
    image: `${baseUrl}images/wireless-mouse/wireless-mouse-1000.webp`,
    imageSrcSet: `${baseUrl}images/wireless-mouse/wireless-mouse-640.webp 640w, ${baseUrl}images/wireless-mouse/wireless-mouse-1000.webp 1000w`,
    description:
      "A practical wireless mouse designed to provide precision, comfort and convenience.",
    features: [
      "Wireless connectivity",
      "Ergonomic design",
      "Precise optical tracking",
      "Compact and portable",
    ],
  },
];

export default products;
