<template>
    <micro-app v-if='show' name='workBench' :url='supplierUrl' iframe :data="dataForChild"></micro-app>
</template>
<script setup lang="ts">
    // interface DataForChild {
    //     token:String        
    // }
    // import microApp from '@micro-zoe/micro-app'
    const config = useRuntimeConfig()
    const supplierUrl = ref<string>(config.public.supplierUrl)
    const show = ref<boolean>(false)
    const authStore = useAuthStore()
    const dataForChild = computed(()=>{
        return {
            token: authStore.token || ''
        }
    })

    onMounted(async ()=> {
        if(import.meta.client){
            show.value = true
        }   
        const { default: microApp } = await import('@micro-zoe/micro-app')
        microApp.setData('workBench', {
            token: authStore.token || ''
        })  
    })

    
</script>
