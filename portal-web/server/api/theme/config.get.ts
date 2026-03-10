export default defineEventHandler(async (event): Promise<ApiResponse<string>> => {
    try {
        const primaryColor = '#2B59FF' //'#ef4444' // '#3b82f6'
        return {
            code: 200,
            data: primaryColor,
            message: '主题色获取成功'
        }
    } catch (error) {
        console.error('获取主题色失败:', error)
        return {
            code: 500,
            data: '',
            message: '获取主题色失败'
        }
    }
})
