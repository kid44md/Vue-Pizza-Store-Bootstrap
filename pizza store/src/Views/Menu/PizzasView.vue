<script setup> 
    import { ref } from 'vue';
const items = ref([{category:'/pizzas/bacon.jpg', altName:'bacon pizza'}, {category:'/pizzas/brit.jpg', altName:'brit'}]); 
</script>
<template>
    <h1>All Pizzas</h1>

<div class="container ">

<div class="row">
<div v-for="(item, index)  in items" :key="index" class="col-sm-6">
      <div class="card img-fluid w-100" >
            <img class="card-img-top" :src="item.category" :alt="item.altName" style="width:100%">
            <div class="card-img-overlay d-flex flex-column justify-content-end">
                <h4 class="card-title align-self-end">Bacon Pizza</h4>
                <p class="card-text align-self-end">$19.99</p>
                <a href="#" class="btn btn-primary">Add Pizza</a>
            </div>
        </div>
</div>


</div>
      
      </div>
    
</template>
<style lang="css" scoped>


.card-title{
  color: white;
}
.card-text{
  color: white;
}
</style>