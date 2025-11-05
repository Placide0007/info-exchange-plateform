<template>
    <form class="md:w-[400px] md:p-0 w-full p-3 flex gap-5 flex-col" action="" method="post">
        <h1 class="text-center text-3xl font-bold mb-4">Sign in into Lorem</h1>
        <input 
            placeholder="Your Pseudo.." 
            class="bg-gray-300 px-4 py-3 rounded-xs text-black w-full" 
            type="text" 
            name="" 
            id=""
        >

        <input 
            placeholder="Email.." 
            class="bg-gray-300 px-4 py-3 rounded-xs text-black w-full" 
            type="email" 
            name="" 
            id=""
        >

        <input 
            placeholder="Password.." 
            class="bg-gray-300 px-4 py-3 rounded-xs text-black w-full" 
            type="password" 
            name="" 
            id=""
        >

        <button class="bg-green-700 rounded-xs cursor-pointer p-4" type="submit">Sign in</button>

        <div class="flex justify-center items-center gap-3" >
            <p>Already have an account?</p>
            <router-link class="underline" to="/login">login</router-link>
        </div>
        
    </form>
</template>