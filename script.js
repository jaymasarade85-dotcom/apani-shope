// 1. Cart Logic
let count = 0;
const badge = document.querySelector('.badge');
const addBtns = document.querySelectorAll('.add-btn');

addBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        badge.innerText = count;
        alert("सामान कार्ट में जोड़ दिया गया है!");
    });
});

// 2. Search Logic (Best Version)
const searchInput = document.getElementById('product-search');
const cards = document.querySelectorAll('.product-card');
const noProductMsg = document.getElementById('no-product');

searchInput.addEventListener('input', (e) => {
    const value = e.target.value.toLowerCase();
    let found = false;

    cards.forEach(card => {
        const name = card.getAttribute('data-name').toLowerCase();
        if(name.includes(value)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    // अगर कोई सामान न मिले
    noProductMsg.style.display = found ? "none" : "block";
});