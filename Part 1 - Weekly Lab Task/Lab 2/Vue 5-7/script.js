const app = Vue.createApp({
    data() {
    return {
        cart: 1, //Task 6
        name: "Luu Pham Nhat Quang",
        id: "GCS220196",
        product: "Socks",
        description: "Nhat Quang's Socks",
        image: './images/socks_blue.jpg',
        inStock: true, // Task 7 Challenge
        url: 'https://www.vuemastery.com', // Task 3 Challenge
        inventory: 45, //Task 4
        onSale: true, //Task 4 challenge
        details: ['50% cotton', "30% wool", "20% polyester"],
        //Task 5
        variants: [
            { id: 2234, color: 'green',  image: './images/socks_green.jpg'},
            { id: 2235, color: 'blue',  image: './images/socks_blue.jpg'},
        ],
        sizes: ['S', 'M', 'L', 'XL'] // Task 5 Challenge
    }
    },
    methods: {
    // Task 6
        addToCart() {
            this.cart += 1
        },
        updateImage(variantImage) {
            this.image = variantImage
        },
    // Task 6 Challenge
        removeFromCart() {
            if (this.cart >= 1) {
                this.cart -= 1
            }
        },
    }
})

app.mount('#app')