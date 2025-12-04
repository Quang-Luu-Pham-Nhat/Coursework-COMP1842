const app = Vue.createApp({
    data() {
        return {
            name: 'Luu Pham Nhat Quang',
            id: 'GCS220196',

            cart: [],
            premium: true
        }
    },
    methods: {
        updateCart(id) {
            this.cart.push(id)
        },
        //Task 10 Challenge
        removeById(id) {
            const index = this.cart.indexOf(id)
                if (index > -1) {
                    this.cart.splice(index, 1)
                }
        }
    }
})
