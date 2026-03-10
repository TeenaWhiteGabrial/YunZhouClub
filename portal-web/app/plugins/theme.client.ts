export default defineNuxtPlugin(async () => {
    // 只在客户端执行
    if (import.meta.client) {
        const { initTheme } = useTheme()

        try {
            // 初始化主题配置
            await initTheme()
        } catch (error) {
            
        }
    }
})
