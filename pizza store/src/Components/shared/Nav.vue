<script setup>
    import { ref } from 'vue';

const email = ref("");
const password = ref("");

const guestUser = ref(false);

// function clearForm(){
//   email.value = "";
//   password.value = "";
// }

</script>


<template>
<!-- Nav Original  -->
<header>
    <slot name="user-logged-nav">
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <a class="navbar-brand" href="#">Navbar</a>
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse custom " id="navbarNavAltMarkup">
    <div class="navbar-nav">
    <router-link class="nav-link" :to="{name:'Home'}">Home<span class="sr-only">(current)</span></router-link>
    <router-link class="nav-link" :to="{name:'Menu'}">Menu</router-link>
    <router-link class="nav-link" :to="{name:'About'}">About</router-link>
    </div>
    <span class="">
       <button class="btn btn-primary" data-toggle="modal" data-target="#signInModal">Sign In</button>
    </span>
  </div>
</nav>
</slot>
</header>



<section>
        <slot name="user-logout-modal">
    <div  class="modal"  id="signInModal" tabindex="-1" role="dialog">
  <div class="modal-dialog" role="document">

    <!-- Sign In modal  -->
<!--  -->

<div v-if=" guestUser" class="modal-content">
      <div class="modal-header w-100">
        <h5 class="modal-title">Sign In</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
 <form>
  <div class="mb-3 mt-3">
    <label for="email" class="form-label">Email:</label>
    <input type="email" class="form-control" id="email" placeholder="Enter email" name="email" v-model="email">
  </div>
  <div class="mb-3">
    <label for="pwd" class="form-label">Password:</label>
    <input type="password" class="form-control" id="pwd" placeholder="Enter password" name="pswd" v-model="password">
  </div>
  <div class="form-check mb-3">
    <label class="form-check-label">
      <input class="form-check-input" type="checkbox" name="remember"> Remember me
    </label>
  </div>
  <div class="d-flex justify-content-between">
  <button type="submit" class="btn btn-primary ">Submit</button>
  <button type="button" class="btn btn-primary"  @click="guestUser = !guestUser">Create Account</button>
  </div>
</form>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
      </div>
    </div>

<!-- Create a new account modal -->
<!--  -->

<div v-if="!guestUser"  class="modal-content">
      <div class="modal-header w-100">
        <h5 class="modal-title">Create Account</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
 <form>
  <div class="mb-3 mt-3">
    <label for="email" class="form-label">Email:</label>
    <input type="email" class="form-control" id="email" placeholder="Enter email" name="email" v-model="email">
  </div>
  <div class="mb-3">
    <label for="pwd" class="form-label">Password:</label>
    <input type="password" class="form-control" id="pwd" placeholder="Enter password" name="pswd" v-model="password">
  </div>
  <div class="form-check mb-3">
    <label class="form-check-label">
      <input class="form-check-input" type="checkbox" name="remember"> Remember me
    </label>
  </div>
  <div class="d-flex justify-content-between">
  <button type="submit" class="btn btn-primary ">Submit</button>
  <button type="button" class="btn btn-primary" @click="guestUser = !guestUser">Already A User</button>
  </div>
</form>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
      </div>
    </div>

  </div>
</div>
</slot>
</section>



</template>




<style lang="css" scoped>
.custom{
    /* justify-content: space-between; */
    justify-content: end;
}
</style>