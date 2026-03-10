// 服务端运行，天然支持跨域
import { ApiResponse } from '~~/shared/types/response'
import defaultConfig from "~~/server/mock/default.config"

//  import { homeConfigData } from "~~/server/mock/community.config"
enum COMPONENTTYPE {
    HEADER = 'header',
    PAGE = 'page',
    FOOTER = 'footer'
}

// 域名管理类型
interface DOMAINTYPE {
    id: string
    domain: string
    pageId: string
}

interface PAGECONFIGTYPE {
    id: string
    name: string
    description: string    
    pageAndComponentList: COMPONENTINTERFACE[]
}

interface COMPONENTINTERFACE {
    id: string
    pageId: string
    type: COMPONENTTYPE
    component: string
    props: string
    seq: number
}

interface COMPONTENT_TYPE {
    component: string
    props: any
}

interface COMPONENT_CONFIG_RESULT_TYPE {
    id: string 
    name: string
    description: string
    pageAndComponentList: COMPONTENT_TYPE[]
}

 async function handleDataGet<T>(way: GetDataWayEnum, apiPath: string, resourceType: string, staticData: T[],baseURL:string,JsonData?:T[]): Promise<T[]> {

    let resData: T[] = []
    if (way === GetDataWayEnum.STATIC) {        
        resData = staticData || []
    } else if(way === GetDataWayEnum.JSON){
        resData = JsonData || []
    } else if (way === GetDataWayEnum.RESOURCE) {
        const resourceList: any[] = []
        resData = resourceList.filter(item => item.type === resourceType) as T[]
    } else if (way === GetDataWayEnum.API) {
        const reg = /^https?:\/\/[-\w+&@#/%?=~|!:,.;]+[-\w+&@#/%=~|]$/         
        const url = reg.test(apiPath) ? '' : baseURL

        const { code, data, message }: ApiResponse<any> = await $fetch(`${url}/${apiPath}`)
        
        if (code === 200 && data) {
            resData = data as T[]
        } else {
            console.log('Api请求数据失败：', message)
        }
    } else {
        console.log('错误的请求数据方式：', way)
    }
     return resData
}

export default defineEventHandler(async (event): Promise<ApiResponse<COMPONENT_CONFIG_RESULT_TYPE | null>> => {
    const pageAndComponentList = defaultConfig.pageConfigData

    const pageComponentPromises = pageAndComponentList.sort((a, b) => {
        return a.seq - b.seq
    }).filter((item) => item.type === COMPONENTTYPE.PAGE)
        .map(async (item) => {
            const props = JSON.parse(item.props)
            if (props.dataAcquisitionMethod) {
                props.contentList = await handleDataGet(props.dataAcquisitionMethod, props.apiPath, props.resourceType, props.staticData, '')
            } else {
                props.contentList = []
            }
            return {
                component: item.component,
                props
            }
        })

    const filteredPageComponents = (await Promise.all(pageComponentPromises))
    return {
        code: 200,
        data: {
            id:'0011',
            name:'云市场',
            description:'云市场首页',
            pageAndComponentList: filteredPageComponents
        },
        message: '获取页面组件成功'
    }
})
