<template>

<New_Dashboard>

<div class="min-h-screen bg-slate-50 flex justify-center items-start p-6">

<div class="w-full max-w-5xl bg-white rounded-xl shadow-sm border p-6">


<h1 class="text-2xl font-bold text-slate-900 mb-2">
User Directory
</h1>

<p class="text-sm text-slate-500 mb-6">
Create and manage users.
</p>



<!-- CREATE USER -->

<div class="bg-slate-50 p-5 rounded-xl border mb-6">

<h2 class="text-lg font-bold mb-4">
Create New User
</h2>


<div class="grid grid-cols-2 gap-4">


<input
v-model="form.role_id"
type="number"
placeholder="Role ID"
class="border rounded-lg p-2"
/>


<input
v-model="form.name"
placeholder="Name"
class="border rounded-lg p-2"
/>


<input
v-model="form.email"
type="email"
placeholder="Email"
class="border rounded-lg p-2"
/>


<input
v-model="form.password"
type="password"
placeholder="Password"
class="border rounded-lg p-2"
/>


<input
v-model="form.phone"
placeholder="Phone"
class="border rounded-lg p-2"
/>


</div>


<div class="flex items-center gap-2 mt-4">

<input
v-model="form.is_active"
type="checkbox"
/>

<span>
Active
</span>

</div>



<button
@click="createUser"
class="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
>

Create User

</button>


</div>




<!-- USER LIST -->


<div class="overflow-x-auto">


<table class="w-full text-left">


<thead>

<tr class="border-b text-sm text-slate-500">

<th class="p-3">
Name
</th>

<th class="p-3">
Email
</th>

<th class="p-3">
Phone
</th>

<th class="p-3">
Status
</th>

</tr>

</thead>



<tbody>


<tr
v-for="user in users"
:key="user.id"
class="border-b hover:bg-slate-50"
>


<td class="p-3">

{{ user.name }}

</td>


<td class="p-3">

{{ user.email }}

</td>


<td class="p-3">

{{ user.phone }}

</td>


<td class="p-3">

<span
class="px-3 py-1 rounded-full text-xs"
:class="user.is_active 
? 'bg-green-100 text-green-700'
: 'bg-red-100 text-red-700'"
>

{{ user.is_active ? 'Active' : 'Inactive' }}

</span>


</td>


</tr>


</tbody>


</table>


</div>



</div>

</div>


</New_Dashboard>


</template>



<script setup>


import { ref, onMounted } from "vue"
import New_Dashboard from "./New_Dashboard.vue"
import api from "../../services/api"



const users = ref([])



const form = ref({

role_id:1,
name:"",
email:"",
password:"",
phone:"",
is_active:true

})




// GET USERS

const fetchUsers = async()=>{


try{


const response = await api.get("/user")


console.log(response.data)



users.value = response.data.users



}catch(error){

console.log(error)

}


}




// CREATE USER


const createUser = async()=>{


try{


const response = await api.post(
"/user",
form.value
)


console.log(response.data)


alert("User Created Successfully")



// clear form

form.value={

role_id:1,
name:"",
email:"",
password:"",
phone:"",
is_active:true

}



// reload table

fetchUsers()



}catch(error){


console.log(error.response)


alert(
error.response?.data?.message 
|| 
"Create User Failed"
)


}


}




onMounted(()=>{

fetchUsers()

})


</script>