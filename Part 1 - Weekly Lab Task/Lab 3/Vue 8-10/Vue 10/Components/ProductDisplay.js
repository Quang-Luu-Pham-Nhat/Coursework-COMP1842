app.component('product-display', {
    props: {
        premium: {
            type: Boolean,
            required: true
        }
    },
    template:
    /*html*/
    `<div class="product-display">
        <div class="product-container">
          <div class="product-image">
            <img :class="{'out-of-stock-img': !inStock}" v-bind:src="image">
          </div>
          <div class="product-info">
            <h1>{{ title }}</h1>
            <p>{{ sale }}</p>
            <p v-if="inStock">In Stock</p>
            <p v-else>Out of Stock</p>

            <p>Shipping: {{ shipping }}</p>

            <product-details :details="details"></product-details> <!--Task 9 challenge-->
            <ul>
                <li v-for="detail in details">{{ detail }}</li>
            </ul>
            <div v-for="(variant, index) in variants" 
            :key="variant.id" 
            @mouseover="updateVariant(index)" 
            class="color-circle" 
            :style="{backgroundColor: variant.color}">
            </div>

            <!--Task 10 Challenge -->
            <button 
                class="button"  
                :class="{disabledButton: !inStock}" 
                :disabled="!inStock"
                v-on:click="addToCart">
                Add to Cart
            </button>

            <button 
                class="button" 
                :class="{disabledButton: !inStock}" 
                :disabled="!inStock" 
                @click="removeFromCart">
                Remove Item
            </button>
          </div>
        </div>
    </div>`,
    data() {
        return {
            name: 'Luu Pham Nhat Quang',
            id: 'GCS220196',

            product: 'Sock',
            brand: "Quang Luu",
            selectedVariant: 0,
            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                {id: 2234, color: 'green', image: './images/socks_green.jpg', quantity: 50},//task
                {id: 2235, color: 'blue', image: './images/socks_blue.jpg', quantity: 0},//task
            ],
            onSale: false, 
        }
    },
    methods: {
        addToCart() {
            this.$emit('add-to-cart', this.variants[this.selectedVariant].id) //Task 10
        }, 
        // Task 10 Challenge
        removeFromCart() {
            this.$emit('remove-from-cart', this.variants[this.selectedVariant].id)
        },
        updateVariant(index) {
            this.selectedVariant = index
        }
    },
    computed: {
        title() {
            return this.brand + ' ' + this.product
        },//task
        image() {
            return this.variants[this.selectedVariant].image
        },//task
        inStock() {
            return this.variants[this.selectedVariant].quantity
        },//task
        shipping() {
            if (this.premium) {
                return 'Free'
            }
            return 2.99 //task 9
        }
    }
})