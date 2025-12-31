<script setup>
import Nav from '@/Components/shared/Nav.vue';
import { ref } from 'vue';
import CheckoutSlider from '@/Components/shared/CheckoutSlider.vue';

const isCartOpen = ref(false);

function toggleCart (){
  isCartOpen.value = !isCartOpen.value;
  console.log(isCartOpen.value);
}


</script>

<template>


   
   <!-- SIGN OUT MODAL CONTENT  -->
   <!-- <template v-slot:user-log-out-modal>
<div class="modal"  id="signOutModal" tabindex="-1" role="dialog">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header w-100">
        <h5 class="modal-title">Account Sign Out</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body text-center">
        <p>Signing Out......</p>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
      </div>
    </div>
  </div>
</div>
   </template> -->
<Nav>

    <!-- NEW NAV WITH SIGN OUT MODAL -->
 <template  v-slot:user-logged-nav>
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <a class="navbar-brand" href="#">Pizza Store</a>
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse custom " id="navbarNavAltMarkup">
    <div class="navbar-nav">
    <router-link class="nav-link" :to="{name:'Home'}">Home<span class="sr-only">(current)</span></router-link>
    <router-link class="nav-link" to="/Menu/">Menu</router-link>
    <router-link class="nav-link" :to="{name:'About'}">About</router-link>
     <router-link class="nav-link" to="" @click.prevent="toggleCart">Cart <span class="badge badge-primary">4</span></router-link>
    </div>
    <span class="">
       <button class="btn btn-primary" data-toggle="modal" data-target="#signOutModal">Sign Out</button>
    </span>
  </div>
</nav>
   </template>
<template v-slot:user-logout-modal>

    <div class="modal fade" id="signOutModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Sign Out</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        Signing out....please wait
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
      </div>
    </div>
  </div>
</div>
</template>
</Nav>
<CheckoutSlider :is-open="isCartOpen" @close="toggleCart"></CheckoutSlider>
<router-view></router-view>

</template>

<style lang="css" scoped>
    .modal-custom-title{
        text-align: center;
    }
    .custom{
    
    justify-content: end;
}

    .img-thumbnail{
    height: 50px;
    width: 50px;
}

.closebtn{
    font-size: 36px;    
    margin-left: 12rem;
}

#Close-Button{
margin-left: 75px;
}


.check-out-box{
    position: fixed;
    top: 0px;
    right: 0px;
    height: 100%;
    width: 0px;
    /* background-color: black; */
    z-index: 1;
    transition: .5s;
}

</style>