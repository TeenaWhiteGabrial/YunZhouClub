/**
 * 默认配置
 */

//  顶部配置
export const headerConfigData = {
    "columnHeight": "4rem",
    "columnleftRight": "3rem",
    "leftRightPadding": "1rem",
    "fixStyle": "sticky",
    "columnBgColor": "#fff",
    "textColor": "#333",
    "columnPosition": "left",
    "usePathMatch": true,
    "useApi": false,
    "apiPath": "https://jiangxi.inspuriip.com/gateway/portal/open/columns",
    "columnData": [
        {
            "id": "175483724683077barxeq6nr",
            "columnName": "首页",
            "columnLink": "/",
            "child": [],
            "sequence": "21",
            "runType": "1"
        },
        {
            "id": "1754837260690402mmxgl7lu",
            "columnName": "商品列表",
            "columnLink": "/goods-list",
            "child": [],
            "sequence": "22",
            "runType": "1"
        }
    ],
    "showRegisterButton": false,
    "workBenchList": [
        {
            "name": "企业工作台",
            "link": "/cloud-market/user-center",
            "needLogin": true,
            "showRoles": []
        },
        {
            "name": "服务商工作台",
            "link": "http://devtest.inspuriip.com:30005/cloud-market-manage-web/#/login?redirect=/index",
            "showRoles": ["service_provider"],
            "needLogin": true
        },
        {
            "name": "运营工作台",
            "link": "http://devtest.inspuriip.com:30005/cloud-market-manage-web/#/login?redirect=/index",
            "showRoles": ["superAdmin",
                "admin"],
            "needLogin": true
        },
        {
            "name": "个人工作台",
            "link": "iip.inspur.com",
            "needLogin": true,
            "showRoles": null
        }
    ],
    "dropdownList": [
        {
            "name": "认证中心",
            "link": "/cloud-market/user-center"
        }
    ]
}

// 页面配置
export const pageConfigData = [
    {
        "id": "2013560121664167937",
        "pageId": "2024121317060001",
        "type": "page",
        "component": "HomeBanner",
        "props": "{\"height\":\"30.625rem\",\"effect\":\"fade\",\"navigation\":true,\"buttonColor\":null,\"dataAcquisitionMethod\":\"Static\",\"apiPath\":null,\"staticData\":[{\"src\":\"https://res-video.hc-cdn.com/cloudbu-site/china/zh-cn/marketplace/mkp-home/General/banner.mp4\",\"title\":\"B2B企业应用 一站购平台\",\"desc\":\"一站式的应用智能查找、免费试用和自动部署\",\"link\":\"http://devtest.inspuriip.com:30005/\",\"button\":{\"show\":true,\"text\":\"了解我们\"}},{\"src\":\"https://res-video.hc-cdn.com/cloudbu-site/china/zh-cn/Banner-KooGallery-test/9.25AI-banner.mp4\",\"title\":\"AI应用商店 赋能企业增长\",\"desc\":\"普惠AI服务千行百业，聚力加速共赢商业未来\",\"link\":\"https://marketplace.huaweicloud.com/markets/ai/index.html\",\"button\":{\"show\":true,\"text\":\"点击进入\"}}]}",
        "seq": 1
    }
]


// 底部信息栏配置
export const footerConfigData = {
    "contactsObj": null,
    "recommendProductions": [
        { "product_name": "工业数据中台", "link": "https://iip.inspur.com/" },
        { "product_name": "统一身份认证", "link": "https://iip.inspur.com/" },
        { "product_name": "大屏设计系统", "link": "https://iip.inspur.com/" },
        { "product_name": "工业数字孪生", "link": "https://iip.inspur.com/" },
        { "product_name": "工业模型门户", "link": "https://iip.inspur.com/" },
        { "product_name": "质量码服务系统", "link": "https://iip.inspur.com/" },
        { "product_name": "大型数字化平台GSCloud", "link": "https://iip.inspur.com/" },
        { "product_name": "区块链引擎服务（IBES）", "link": "https://iip.inspur.com/" },
        { "product_name": "智能对话", "link": "https://iip.inspur.com/" }
    ],
    "friendlyLinks": [
        { "name": "工业和信息化部", "url": "https://iip.inspur.com/" },
        { "name": "浪潮官网", "url": "https://iip.inspur.com/" },
        { "name": "中国信息通信研究院", "url": "https://iip.inspur.com/" },
        { "name": "浪潮云官网", "url": "https://iip.inspur.com/" },
        { "name": "工业互联网产业联盟", "url": "https://iip.inspur.com/" },
        { "name": "工业互联网（工信部）", "url": "https://iip.inspur.com/" }
    ],
    "email": "Email:lcgyhlw@inspur.com",
    "after_sale_hotline": "400-624-5688请按3",
    "pre_sale_hotline": "400-624-5688请按3",
    "contact_us": ["https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/P6Pvg57EsW1c1768957766640937.jpg"]
}

export default {
    headerConfigData,
    pageConfigData,
    footerConfigData
}
