// Product Data
const products = [
    { name: "Khara Mixture/Sev Mixture", desc: "A crunchy, savory mix containing besan (gram flour) sev, fried peanuts, chana dal, and spices.", price: "₹250/kg", img: "https://i0.wp.com/s3.ap-south-1.amazonaws.com/media.florafoods.in/wp-content/uploads/2022/06/24035331/Sev-Mixture-01.jpg?fit=800%2C800&ssl=1" },
    { name: "Khara Sev", desc: "A spicy, crispy snack made with gram flour, turmeric, and chili powder.", price: "₹200/kg", img: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2024/8/7/84e34ba4-db01-4e07-b910-a59b9b4736a6_103710ac-8b2f-4ab4-9cbd-1e4e85efc1ce.jpg" },
    { name: "Khara Kaddi / Spicy Sticks", desc: "Savory, thin, crispy sticks often found in bakeries.", price: "₹200/pkt", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhsiyPVSQJZnqMrUkhiDfVUFKtQm6viYC6fg&s" },
    { name: "Khara Boondi", desc: "Fried gram flour droplets seasoned with curry leaves and spices.", price: "₹240/kg", img: "https://vegrecipesofkarnataka.com/assets/img/kara-boondi/kara-boondi-recipe.jpg" },
    { name: "Savanur Khaara", desc: "A popular, very spicy snack from North Karnataka.", price: "₹220/kg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcS9TDwHufi86j9LYwCr168uSD0fm3yfYavg&s" },
    { name: "Mangalori Mix", desc: "A specifically spicy mixture.", price: "₹210/kg", img: "https://thumbs.dreamstime.com/b/bowl-crispy-golden-fried-lentils-moong-dal-snack-filled-savory-indian-made-known-its-crunchy-texture-401581963.jpg" },
    { name: "Andhra Khara (Karapu Boondi/Murukku)", desc: "Known for being hot and spicy.", price: "₹220/kg", img: "https://imgs.etvbharat.com/etvbharat/prod-images/18-07-2025/1200-675-24615192-thumbnail-16x9-karam-boondi-recipe.jpg" }
];

// Load Products
const container = document.getElementById('product-container');
products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card reveal';
    card.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <p><strong>${p.price}</strong></p>
        <a href="https://wa.me/919403907306?text=Hello%20I%20want%20to%20order%20${encodeURIComponent(p.name)}%20from%20Maharaj%20Ji%20Khare%20Wala" class="btn btn-gold">Order Now</a>
    `;
    container.appendChild(card);
});

// Scroll Reveal Animations
ScrollReveal().reveal('.reveal', {
    delay: 200,
    distance: '50px',
    origin: 'bottom',
    duration: 1000,
    interval: 100
});

// Form Handling
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('custName').value;
    const prod = document.getElementById('prodSelect').value;
    const qty = document.getElementById('custQty').value;
    const msg = document.getElementById('custMsg').value;
    
    const waText = `Hello Maharaj Ji, I am ${name}. I want to order ${qty} of ${prod}. ${msg}`;
    const waUrl = `https://wa.me/919403907306?text=${encodeURIComponent(waText)}`;
    
    window.open(waUrl, '_blank');
});
