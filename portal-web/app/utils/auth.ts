/**
 * 跳转登录页面逻辑，分3种：maxkey、cloudMarket、uoc
 */
export async function goLoginPage(redirectUrl?:string) {
    const config = useRuntimeConfig()
    if (['uoc', 'maxkey'].includes(config.public.loginType)) {
        const state = Math.floor(Math.random() * 10000000000)
        await navigateTo(`${config.public.loginUrl}${window.location.origin}${window.location.pathname}&state=${state}`, { external: true })
    } else if (redirectUrl){
        await navigateTo(`/login?redirect=${redirectUrl}`)
    } else {
        await navigateTo(`/login?redirect=${window.location.pathname}${window.location.search}`) 
    }
}

/**
 * 跳转注册页面
 */
export async function goRegisterPage(){
    const config = useRuntimeConfig()
    const registerUrl = config.public.registerUrl
    await navigateTo(registerUrl, { external: isExternalUrl(registerUrl) })
}

/**
 * 登出逻辑
 */
export async function goLogout() {
    const authStore = useAuthStore()
    const config = useRuntimeConfig()
    if (['uoc', 'maxkey'].includes(config.public.loginType)){
        authStore.clearLoginInfo()
        await navigateTo(`${config.public.logoutUrl}${window.location.origin}${window.location.pathname}`, { external: true, })
    } else {
        const {success, message} = await authStore.ownLogout()
        if (success){
            // ElMessage.success(message)
            navigateTo('/')
        } else {
            ElMessage.error(`登出失败：${message}`)
        }
    }
}

/** 
 * maxkey，gateway登录、获取用户信息逻辑
 */
export async function maxkeyGatewayLoginAbout(){

}

/**
 * uoc 登录、获取租户信息、Token、用户信息逻辑
 *  */ 
export async function maxkeyUocLoginAbout(){
    if(import.meta.client){        
        const config = useRuntimeConfig()
        const authStore = useAuthStore()
        
        if (!useSite().siteConfig.tenantId){
            await useSite().fetchSiteConfig()
        }

        const searchParam = new URLSearchParams(window.location.search)
        const paramCode = searchParam.get('code')

        if (!paramCode){
            return
        }
        
        const tenant_id = useSite().siteConfig.tenantId
        const redirect_uri = window.location.origin
        const res:any = await $fetch('/uoc/user/login', {
            method: 'post',
            baseURL: config.public.apiBase,
            body:{
                tenant_id,
                code: paramCode,
                redirect_uri
            }
        })
        clearCode()
        if(res?.success === 'success'){
            authStore.setToken(res.data?.maxKey_token)
            authStore.setLoginInfo({
                userName: res.data.USER.USER_NAME,
                phone: res.data.USER.LOGIN_PHONE,
                token: res.data?.maxKey_token,
            })
            authStore.setToken(res.data?.maxKey_token)
        }
    }
}

export function clearCode(){
    // 获取当前 URL
    const url = new URL(window.location.href);
    // 删除 code 参数
    url.searchParams.delete('code');
    // 生成新的 URL（包含剩余参数）
    const newUrl = url.pathname + url.search;
    // 替换地址栏
    window.history.replaceState({}, '', url.toString());
}
