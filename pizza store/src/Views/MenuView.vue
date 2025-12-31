<script setup>
    
/* Set the width of the side navigation to 250px and the left margin of the page content to 250px */
function openNav() {
  document.getElementById("checkOut").style.width = "250px";
  document.getElementById("main").style.marginRight = "250px";
}

/* Set the width of the side navigation to 0 and the left margin of the page content to 0 */
function closeNav() {
  document.getElementById("checkOut").style.width = "0";
  document.getElementById("main").style.marginRight = "0";
}


</script>


<template>
<!-- <div id="main" class="container-fluid">
    <section id="header" class="text-center">
    <h1>Menu</h1>    
    </section>
    <section id="content">
        <div class="row flex-column align-content-center">
            <div class="col-sm-6 text-center">
                
                 <router-link to="/Menu/Pizza">Pizza</router-link> -->
                <!-- <img src="/pizzas/pepperoni.jpg" class="img-thumbnail"  alt="">
                <span><router-link to="/Menu/Pizza">Pizza</router-link></span>
            </div>
        </div>
    </section>
</div> --> 


<div id="main" class="container-fluid">



<div class="row mt-4">
    <div class="col-sm-6 text-center  pizza">
        <img src="/pizzas/bacon.jpg" class=" w-50 " alt="">
        <span class="">
            <router-link to="/Menu/Pizza">Shop Pizza</router-link>
        </span>
    </div>
    <div class="col-sm-6 text-center bread">
        <img src="/breads/crazycombo.jpeg" class=" w-50" alt="">
        <span>
            <router-link to="/Menu/Bread">Shop Bread</router-link>
        </span>
    </div>
    <div class="col-sm-6 text-center salad">
        <img src="/salad/chickencaesar.jpeg" class=" w-50" alt="">
        <span>
            <router-link to="/Menu/Salad">Shop Salad</router-link>
        </span>
    </div>
    <div class="col-sm-6 text-center drinks">
        <img src="/drinks/2L-pepsi.jpeg" class=" w-50" alt="">
        <span>
            <router-link to="/Menu/Drinks">Shop Drinks</router-link>
        </span>
    </div>
</div>
</div>
    <router-view></router-view>
</template>
<style lang="css" scoped>

.pizza{
    margin-bottom: 2rem;
}


.bread{
      margin-bottom: 2rem;
}

.drinks{
    margin-top: 2rem;
}

span{
    margin-left: 1rem;
}

</style>