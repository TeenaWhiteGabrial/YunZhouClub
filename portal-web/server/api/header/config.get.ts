import defaultConfig from "~~/server/mock/default.config"

// 顶部导航栏数据结构
interface HEADER_CONFIG_RESULT_TYPE {
    id: string
    name: string
    description: string
    headerName: string
    headerProps: any
    footerName: string
    footerProps: any
}


export default defineEventHandler(async (event): Promise<ApiResponse<HEADER_CONFIG_RESULT_TYPE | null>> => {

    return {
        code: 200,
        data: {
            id: '001',
            name: '顶部导航栏',
            description: '顶底导航栏',
            headerName: 'HeaderApolloNavbar',
            headerProps: defaultConfig.headerConfigData,
            footerName: 'FooterApollo',
            footerProps: defaultConfig.footerConfigData
        },
        message: '获取顶部导航栏组件成功'
    }
})
