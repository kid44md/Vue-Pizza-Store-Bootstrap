<script setup>
    import { ref } from 'vue';
    const items = ref([{category:'/breads/cheesecrazy-puffs.jpeg'}, {category:'/breads/cheesesteak-puffs.jpeg'}, {category:'/breads/crazybread.jpeg'}, {category:'/breads/crazycombo.jpeg'}]);
</script>

<template>
   <div id="main" class="container-fluid">
       <section id="header" class="text-center mt-2">
           <h3>Drinks</h3>
       </section>
       <section id="content">
           <div class="row ">
               <div v-for="(item, index)  in items" :key="index" class="col-sm-6 mb-3">
                   <div class="card img-fluid">
                       <img class="card-img-top" :src="item.category" :alt="item.altName" style="width:100%">
                       <div class="card-img-overlay d-flex flex-column justify-content-end">
                           <h4 class="card-title align-self-end">Bacon Pizza</h4>
                           <p class="card-text align-self-end">$19.99</p>
                           <a href="#" class="btn btn-primary">Add Pizza</a>
                       </div>
                   </div>
               </div>
           </div>
       </section>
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