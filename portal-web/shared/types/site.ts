interface productionType {
    category_name: string
    create_time: string
    publish_status_name: string
    category_names: string
    product_code: string
    product_name: string
    product_img: string
    product_desc: string
    update_time: string
    product_seq: number
    banner_setting: string
    price?: number
    product_id: number
    is_recommend: string
    is_free: string
    jump_type: string
    publish_status: string
}

interface friendlyLinkType {
    name: string
    url: string
}

interface contactsType {
    pre_sale_hotline?: string
    after_sale_hotline?: string
    email?: string
    contact_us?: string
}

interface bottomInfoType {
    /** 热门产品 */
    recommendProductions?: Array<productionType>,
    /** 友情链接 */
    friendlyLinks?: Array<friendlyLinkType>
    /** 联系我们信息 */
    contactsObj?: contactsType
    /** 版权所有 */
    copyright?: string
    /** 备案号 */
    recordInfo?: string
}

/** 网站配置类型定义 */
export interface SiteConfig {
    tenantId?: string // 租户ID
    name: string           // 网站标题
    description: string    // 网站描述
    logo: string          // 网站 URL
    icon: string       // 网站图标    
    contacts?: string      // 联系方式
    bottomInfo?: bottomInfoType // 底部信息
}

/** 默认网站配置 */
export const defaultSiteConfig: SiteConfig = {
    tenantId:'',
    name: '',
    description: '',
    logo: '',
    icon: '',
    contacts: '',
    bottomInfo:{
        recommendProductions: [],
        friendlyLinks: [],
        contactsObj: {},
        copyright: '',
        recordInfo: ''
    },
}
