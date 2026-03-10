<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 顶部导航栏 -->
    <HeaderApolloNavbar v-bind="headerProps" />
    <!-- 主要内容区域 -->
    <main class="flex-1">
      <slot />
    </main>
    <!-- 底部信息栏 -->
    <FooterApollo v-bind="footerProps" />
  </div>
</template>

<script setup lang="ts">
  interface HeaderConfigData {
    headerProps: any
    footerProps: any
  }

  // 显式导入头部组件和底部信息栏
  import HeaderApolloNavbar from '~/components/Header/ApolloNavbar.vue'
  const headerConfigData = ref<HeaderConfigData | null>(null)

  const { data } = await useAsyncData('header', () => useSimpleFetch('/api/header/config',{
    withBaseRouter:true,
    query: {
      /** 一个网站对应一个顶底配置 */
      code: useRuntimeConfig().public.projectKey || useRequestURL().host
    }
  }))

  if (data.value.code === 200) {
    headerConfigData.value = data.value.data
  }

  const headerProps = computed(() => {
    if (!headerConfigData.value) {
      return null
    }
    try{
      return headerConfigData.value.headerProps
    }
    catch(error){
      console.log('栏目JSON解析报错：',error)
    }
  })
  const footerProps = computed(()=>{
    if (!headerConfigData.value) {
      return null
    }
    try {
      return headerConfigData.value.footerProps
    }
    catch (error) {
      console.log('底部信息JSON解析报错：', error)
    }
  })

  const config = useRuntimeConfig()
  const authStore = useAuthStore()

  async function login() {
    try {
      const searchParam = new URLSearchParams(window.location.href)
      const paramCode = searchParam.get('##code')
      if (!paramCode)
        return Promise.resolve()

      const { code, data, message } = await useSimpleFetch<ApiResponse<TokenResponse>>('/prod-api/auth/singleLogin', {
        params: {
          code: paramCode
        },
        noToken: true
      })      
      if (code === 200 && data) {
        authStore.setToken(data.access_token)
        // 登录成功后跳转
        navigateTo('/')
      } else {
        console.error('登录失败:', message || '未知错误')
      }
    } catch (error) {
      console.error('登录过程中发生错误:', error)
    }
  }

  async function getUserInfo(){
    const authStore = useAuthStore()
    if (!!authStore.token) {
      const userRes = await useSimpleFetch<{
        code: number
        msg: string
        roles: string[]
        user: any
      }>('/prod-api/system/user/getInfo', {})
      if (userRes.code === 200 && userRes.user) {
        authStore.setLoginInfo({
          userName: userRes.user.nickName,
          phone: userRes.user.phonenumber,
          email: userRes.user.email,
          roles: userRes.roles || []
        })
      } else {
        ElMessage.error(userRes.msg || '获取用户信息失败')
        return Promise.resolve()
      }
      const { code, msg, data } = await useSimpleFetch<{
        code: string
        msg: string
        data: {
          userId: string,
          applied: string[]
        }
      }>('/prod-api/cloudMarket/user/getUserInfo', {})
      if (code === 200 && data && data.userStatus) {
        let roleInfo = []
        if(data.userStatus.includes('personal_approved')){
          roleInfo.push(ROLE_STATUS.PERSONAL)
        }
        if(data.userStatus.includes('business_approved')){
          roleInfo.push(ROLE_STATUS.BUSINESS)
        }
        if(data.userStatus.includes('service_provider_approved')){
          roleInfo.push(ROLE_STATUS.SERVICE_PROVIDER)
        }
        authStore.setLoginInfo({
          userId: data.userId,
          roles: roleInfo // 审核通过的权限
        })
      } else{
        ElMessage.error(msg || '获取用户信息失败')
        return Promise.resolve()
      }
    }
  }

  onMounted(async () => {   
    if (import.meta.client) {
      // 动态导入 microApp 以确保仅在客户端加载
      const { default: microApp } = await import('@micro-zoe/micro-app') 
      microApp.start()
    }   
    if (config.public.loginType ==='maxkey'){  
      await login()
      await getUserInfo()
    } else if(config.public.loginType === 'uoc'){
      await maxkeyUocLoginAbout()
    } else if (config.public.loginType === 'own'){
      await getUserInfo()
    }
  })

</script>
