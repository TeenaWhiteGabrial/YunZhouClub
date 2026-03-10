// 全局主题状态
const themeConfig = ref<ThemeConfig>(defaultTheme)

/**
 * 根据主题色衍生其他颜色
 */
function deriveColors(primaryColor: string): ThemeConfig {
    const [h, s, l, a] = hexToHsla(primaryColor)

    return {
        primary: primaryColor, // 主题色
        primaryDark: hslaToHex(h, s, Math.max(10, l - 10), a),     // 稍深的主题色
        primaryDarker: hslaToHex(h, s, Math.max(5, l - 15), a),     // 更深的主题色
        primaryPale: hslaToHex(h, s, Math.max(10, l + 10), a),  // 浅色版本 - 调整为比primary更浅但比primaryLight更深

        primaryLight: hslaToHex(h, Math.max(10, s - 20), Math.min(95, l + 30), a),  // 白浅色版本
        primaryLighter: hslaToHex(h, Math.max(10, s - 20), Math.min(95, l + 40), a),   // 更白浅色版本
        primaryFaint: hslaToHex(h, Math.max(5, s - 80), Math.min(98, l + 40), a),   // 最浅色版本
        primarySubtle: hslaToHex(h, s, l, 0.1),   // 微妙版本（10%透明度）
        primaryTransparent: hslaToHex(h, s, l, 0.15),   // 半透明版本（20%透明度）
        primaryText: l > 50 ? '#ffffff' : '#333',              // 根据亮度选择文字颜色
    }
}

/**
 * 将衍生的颜色应用到 CSS 变量
 */
function applyColorsToCSS(colors: ThemeConfig): void {
    if (import.meta.client) {
        const root = document.documentElement
        // 设置主题相关的 CSS 变量
        root.style.setProperty('--color-primary', colors.primary)
        root.style.setProperty('--color-primary-dark', colors.primaryDark)
        root.style.setProperty('--color-primary-darker', colors.primaryDarker)
        root.style.setProperty('--color-primary-pale', colors.primaryPale)
        root.style.setProperty('--color-primary-light', colors.primaryLight)
        root.style.setProperty('--color-primary-lighter', colors.primaryLighter)
        root.style.setProperty('--color-primary-faint', colors.primaryFaint)
        root.style.setProperty('--color-primary-transparent', colors.primaryTransparent)
        root.style.setProperty('--color-primary-subtle', colors.primarySubtle)
        root.style.setProperty('--color-primary-text', colors.primaryText)
    }
}

/**
 * 主题色 Composable
 */
export const useTheme = () => {
    /**
     * 从 API 获取主题配置
     */
    const fetchThemeConfig = async (): Promise<void> => {
        try {
            // 调用 API 获取主题色
            const response = await $fetch<ApiResponse<string>>('/api/theme/config')

            if (response.code === 200 && response.data) {
                const primaryColor = response.data

                // 衍生颜色并应用
                const colors = deriveColors(primaryColor)
                themeConfig.value = colors
                applyColorsToCSS(colors)
            } else {
                throw new Error(response.message || '获取主题配置失败')
            }
        } catch (err) {
            console.error('获取主题配置失败:', err)

            // API 失败时使用默认主题
            themeConfig.value = defaultTheme
            applyColorsToCSS(defaultTheme)
        }
    }

    /**
     * 更新主题配置
     */
    const updateTheme = (newTheme: Partial<ThemeConfig>): void => {
        themeConfig.value = { ...themeConfig.value, ...newTheme }
        applyColorsToCSS(themeConfig.value)
    }

    /**
     * 重置为默认主题
     */
    const resetTheme = (): void => {
        themeConfig.value = defaultTheme
        applyColorsToCSS(defaultTheme)
    }

    /**
     * 初始化主题
     */
    const initTheme = async (): Promise<void> => {
        // 首先应用默认主题
        themeConfig.value = defaultTheme
        applyColorsToCSS(defaultTheme)

        // 从 API 获取主题配置
        await fetchThemeConfig()
    }

    return {
        // 状态
        themeConfig,

        // 方法
        fetchThemeConfig,
        updateTheme,
        resetTheme,
        initTheme,
        deriveColors
    }
}