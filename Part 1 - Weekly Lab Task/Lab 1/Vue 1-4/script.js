const app = Vue.createApp({
    data() {
    return {
        name: "Luu Pham Nhat Quang",
        id: "GCS220196",
        product: "Socks",
        description: "Nhat Quang's Socks",
        image: './images/socks_blue.jpg',
        url: 'https://www.vuemastery.com', // Task 3 Challenge
        inventory: 50, //Task 4
        onSale: true //Task 4 challenge
    }
    }
})

app.mount('#app')