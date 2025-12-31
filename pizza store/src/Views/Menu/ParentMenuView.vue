<template>
    <h1>Parent menu</h1>
    <div class="container-lg">
    <div class="row d-flex flex-column mt-3 justify-content-between align-content-center h-100">
        <div class="pizza"> 
        <img src="/images/grey-box.jpg" class="img-fuild  " style="height: 75px;" alt="">
        <router-link to="Home">Pizza</router-link>
          </div>
           <div class="bread mt-2 mb-2"> 
        <img src="/images/grey-box.jpg" class="img-fuild " style="height: 75px;" alt="">
        <router-link to="Home">Bread</router-link>
          </div>
           <div class="drinks"> 
        <img src="/images/grey-box.jpg" class="img-fuild " style="height: 75px;" alt="">
        <router-link to="Salad">Salads</router-link>
          </div>
           <div class="salad mt-2"> 
        <img src="/images/grey-box.jpg" class="img-fuild" style="height: 75px;" alt="">
        <router-link to="Home">Drinks</router-link>
          </div>
    </div>
</div>
    <router-view></router-view>
</template>