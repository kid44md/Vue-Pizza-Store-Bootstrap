<script setup>
import { ref } from 'vue';
import { useUserStore } from '@/Store/userStore';
const pizzaGenres = ref([{category:"/pizzas/meaty.jpg"}, {category:"/pizzas/cheese.jpg"},{category:"/pizzas/brit.jpg"}, {category:"/pizzas/bacon.jpg"}, {category:"/pizzas/salad.jpg"}, {category:"/pizzas/mushroom.jpg"}, {category:"/pizzas/pepperoni.jpg"}]);

</script>
<template>
    
<div class="container-fluid ">
    <section id="home-selection" class="mt-3">
    <div  class="row">
        <div v-for="pizza in pizzaGenres" class="col-lg-3 mb-2">
             <div class="card img-fluid" >
            <img class="card-img-top"  :src="pizza.category"   alt="Bacon Pizza" >
            <div class="card-img-overlay d-flex flex-column justify-content-end">
                <h4 class="card-title align-self-center ">Pizza</h4>
                <a href="#" class="btn btn-primary ">Shop Pizza</a>
                <router-link class="btn btn-primary" to="/Pizza-Menu">Shop Pizzas</router-link>
            </div>
        </div>
        </div>
    </div>
    </section>
</div>

</template>
<style lang="css" scoped>
  
.card-title{
    color:white;
    
}
 .card-text{
        color: white;
    }
</style>