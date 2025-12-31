<script setup>
import { ref, toRefs } from 'vue';

const props = defineProps({
    isOpen:{
        type:Boolean, 
        default:false
    }
});

const {isOpen} = toRefs(props);



/* Set the width of the side navigation to 250px and the left margin of the page content to 250px */
// function openNav() {
//   document.getElementById("checkOut").style.width = "250px";
//   document.getElementById("main").style.marginRight = "250px";
// }

/* Set the width of the side navigation to 0 and the left margin of the page content to 0 */
function closeNav() {
  document.getElementById("checkOut").style.width = "0";
  document.getElementById("main").style.marginRight = "0";
}

</script>


<template>
<div v-show="isOpen">
<div  id="checkOut" :class="{active:isOpen}" class="check-out-box d-flex flex-column bg-light">
    <div class="text-center">
        <h3>Cart</h3>
    </div>
    <div class="closebtn">
<a href="javascript:void(0)" @click="$emit('close')">&times;</a>
    </div>

 <div class="checkOutItems d-flex flex-column">
<div class="row">
    <div class="col-sm-12">
        <img src="/images/grey-box.jpg" class="img-thumbnail">
        <span>Bacon  <span> $19</span></span>
       
    </div>
    <div class="col-sm-12">
        <img src="/images/grey-box.jpg" class="img-thumbnail">
        <span>Bacon  <span> $19</span></span>      
    </div>
</div>
</div>

<div id="Close-Button" class="">
     <router-link class="btn btn-primary" :to="{name:'checkout', params:{username:'guest'}}">Check Out</router-link>
</div>
</div>
</div>
</template>


<style lang="css" scoped>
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
.active{
    width: 250px;
    
}

</style>