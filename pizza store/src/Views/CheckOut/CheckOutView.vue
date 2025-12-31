<script setup>
import { ref } from 'vue';


</script>

<template>

<div id="main">
  
<form>
  <div class="form-group">
    <label for="Name">Name:</label>
    <input type="text" class="form-control" id="Name" placeholder="Full Name">
  </div>
  <div class="form-group">
    <label for="Address">Address</label>
    <input type="text" class="form-control" id="Address" placeholder="Address">
  </div>
  <button type="submit" class="btn btn-primary">Place Order</button>
</form>


<div id="OrderInfo" class="text-center">
<h1>Your Order Here</h1>
</div>

</div>


</template>
<style lang="css" scoped>

</style>