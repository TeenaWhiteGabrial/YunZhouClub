// 服务端运行，天然支持跨域
import { defaultSiteConfig } from '~~/shared/types/site'

export default defineEventHandler(async ({node}): Promise<ApiResponse<SiteConfig | null | string>> => {
    try {
    
        const loginType = useRuntimeConfig()?.public?.loginType
        
        /** maxkey登录模式 */
        if (loginType === 'maxkey'){
            /** maxkey 模式登录系统 */
            return {
                code: 200,
                data: {
                    name: '云市场',
                    description: '最好用的云市场平台',
                    icon: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1648607149757808.ico',
                    logo: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/tUrn7Aw665k51728460521836408.svg',
                    bottomInfo: {
                        contactsObj: {
                            pre_sale_hotline: '400-624-5688请按3',
                            after_sale_hotline: '400-624-5688请按3',
                            email: 'lcgyhlw@inspur.com',
                            contact_us: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/hrPZttqO6Aya1728465770810650.jpg'
                        },
                        recommendProductions: [
                            {
                                "category_name": "工业数据中台",
                                "create_time": "2022-07-14 13:39:44",
                                "publish_status_name": "已发布",
                                "category_names": "工业PaaS-工业数据中台",
                                "product_code": "IDMP",
                                "product_name": "工业数据中台",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/MOZRHT2jQYMq1723184081086599.png",
                                "product_desc": "浪潮工业数据中台(IDM)是面向工业领域的大数据治理与管理基础创新平台，具备可视化数据资产、智能化数据运营、行业级主数据管理、零代码数据治理、多源异构数据集成等五大核心能力，能够快速满足工业企业不同的数据治理场景，同时满足工业企业对数据处理快速实施的需要，可适应用户在不同时期的不同数据管理要求。",
                                "update_time": "2025-08-06 10:55:34",
                                "product_seq": 10,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 183,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "身份安全",
                                "create_time": "2021-09-01 19:52:31",
                                "publish_status_name": "已发布",
                                "category_names": "工业通信-身份安全,工业PaaS-身份管理",
                                "product_code": "IDaaS",
                                "product_name": "统一身份认证",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/7LCE4IRV9lWa1723453665731833.png",
                                "product_desc": "提供统一身份、统一认证、统一授权、安全审计等能力，支持SAML、OAuth2.0、CAS、JWT等常见的认证协议，实现了企业应用集成、跨域单点登录、用户生命周期管理等功能。企业仅需进行简单配置，改动十几行代码，即可实现应用与统一身份认证中心的打通，实现应用跳转的无缝衔接。在提高工作效率、体验的同时，也可降低用户账号密码泄漏的风险。",
                                "update_time": "2024-08-12 17:07:47",
                                "product_seq": 30,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "product_id": 48,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "可视化设计",
                                "create_time": "2022-07-07 15:39:32",
                                "publish_status_name": "已发布",
                                "category_names": "工业PaaS-可视化设计",
                                "product_code": "YYDP",
                                "product_name": "大屏设计系统",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/3A1uttvYGhG41723453693150698.png",
                                "product_desc": "运营大屏是制作可视化运营大屏的有效工具，提供自由布局和自定义样式能力，基于丰富的图表组件，开箱即用、零代码操作，即可实现视觉呈现丰富大屏快速搭建，降低大屏开发成本，使决策者能随时随地掌控业务动态，让每个决策都有数据支撑。",
                                "update_time": "2024-08-12 17:08:14",
                                "product_seq": 40,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 180,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "工业数字孪生",
                                "create_time": "2022-09-01 10:19:30",
                                "publish_status_name": "已发布",
                                "category_names": "工业PaaS-工业数字孪生",
                                "product_code": "GYSZLS",
                                "product_name": "工业数字孪生",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/Q61h42n8QN2E1723184243512586.png",
                                "product_desc": "浪潮云洲工业数字孪生产品是一款低代码的数字孪生场景建设平台，能够实现不同工业应用场景的可视化、实景化及虚拟仿真，如智慧设备、智慧产线、智慧车间、智慧工厂等业务，帮助企业优化产品设计与开发过程、提升质量、提高资源利用率等。支持融合工业大数据、物联网、机理模型、标识解析、人工智能等各类信息技术，实现工业数字空间全业务流程闭环优化。",
                                "update_time": "2025-10-20 14:42:35",
                                "product_seq": 60,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 236,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "工业数据智能",
                                "create_time": "2022-07-25 15:29:40",
                                "publish_status_name": "已发布",
                                "category_names": "工业PaaS-工业数据智能",
                                "product_code": "gymxkmh",
                                "product_name": "工业模型门户",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1690849533863255.png",
                                "product_desc": "工业模型库门户提供浪潮云洲工业模型库对外展示窗口，具备模型分类检索、详情展示及在线试用功能，工业模型库包含数据科学、行业机理、设计仿真、业务流程四类模型，涵盖钢铁、采矿、食品、能源、装备制造、电子信息等多个行业。",
                                "update_time": "2024-09-02 08:59:37",
                                "product_seq": 70,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 185,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "生产制造",
                                "create_time": "2022-08-31 16:18:34",
                                "publish_status_name": "已发布",
                                "category_names": "工业软件-生产制造",
                                "product_code": "zlm",
                                "product_name": "质量码服务系统",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/B9y2THjz6b8F1723187759930336.png",
                                "product_desc": "基于浪潮云洲工业互联网平台、工业互联网标识解析体系，质量码产品研发部打造的质量码产品线服务产品，作为工业互联网平台上层应用，综合运用云计算、大数据、区块链、标识解析等技术，以一物一码为载体，面向目标用户提供信息化的一二三产融合解决方案，对接标识解析体系、工业安全操作系统、大数据中台提供业务数据支撑，上层服务企业、园区、产业的智能制造及供应链体系。建立一二三产融合数字化运营模式，实施“三品战略”：一产管“品种”，二产控“品质”，三产建“品牌”。",
                                "update_time": "2024-08-09 15:16:04",
                                "product_seq": 75,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 230,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "工业应用",
                                "create_time": "2021-11-20 17:06:14",
                                "publish_status_name": "已发布",
                                "category_names": "工业通信-工业应用",
                                "product_code": "GSCloud",
                                "product_name": "大型数字化平台GSCloud",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1690849533863255.png",
                                "product_desc": "浪潮GSCloud实现云、边、端多网融合，实现人、机器和业务网络的实时互联与协同，全面涵盖企业人、财、物、产、供、销全方面管理。实时整合云计算、边缘计算、智能设备端的企业组织数据、互联网数据、物联网数据，实现人、设备和业务网络的实时互联，利用海量数据重塑业务模式，优化制造流程和资源配置，为客户提供更多价值。",
                                "update_time": "2023-04-07 09:29:39",
                                "product_seq": 470,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "product_id": 155,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "区块链",
                                "create_time": "2021-09-01 19:14:23",
                                "publish_status_name": "已发布",
                                "category_names": "工业通信-区块链",
                                "product_code": "IBES",
                                "product_name": "区块链引擎服务（IBES）",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1690849533863255.png",
                                "product_desc": "提供基于Kubernetes部署的区块链基础设施服务，可一键部署多节点区块链网络，使用户可以通过客户端访问并管理该网络，降低用户使用区块链门槛",
                                "update_time": "2023-04-07 09:39:57",
                                "product_seq": 540,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "product_id": 43,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "人工智能",
                                "create_time": "2021-09-01 19:05:16",
                                "publish_status_name": "已发布",
                                "category_names": "工业通信-人工智能",
                                "product_code": "IntelligentConversation",
                                "product_name": "智能对话",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1690849533863255.png",
                                "product_desc": "智能对话基于自然语言理解、知识抽取、机器学习等关键技术，提供知识管理工具、对话引擎、数据统计及分析和开发者工具，精准理解用户对话意图和关键信息，支持用户快速创建个性化智能对话系统",
                                "update_time": "2023-04-07 09:40:01",
                                "product_seq": 550,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0.01,
                                "product_id": 42,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            }
                        ],
                        friendlyLinks: [
                            {
                                "name": "工业和信息化部",
                                "url": "http://www.miit.gov.cn/"
                            },
                            {
                                "name": "中国信息通信研究院",
                                "url": "http://www.caict.ac.cn/"
                            },
                            {
                                "name": "工业互联网产业联盟",
                                "url": "http://www.aii-alliance.org/"
                            },
                            {
                                "name": "浪潮官网",
                                "url": "https://www.inspur.com/"
                            },
                            {
                                "name": "浪潮云官网",
                                "url": "https://cloud.inspur.com/"
                            },
                            {
                                "name": "工业互联网（工信部)",
                                "url": "https://www.miit.gov.cn/ztzl/rdzt/gyhlw/index.html"
                            }
                        ]
                    }
                },
                message: '获取信息成功'
            }
        } else if (loginType === 'own'){
            /** 私有登录模式 */
            return {
                code:200,
                data: {
                    name:'云市场',
                    description:'最好用的云市场平台',
                    icon:'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1648607149757808.ico',
                    logo:'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/tUrn7Aw665k51728460521836408.svg',
                    bottomInfo:{
                        contactsObj:{
                            pre_sale_hotline: '400-624-5688请按3',
                            after_sale_hotline: '400-624-5688请按3',
                            email: 'lcgyhlw@inspur.com',
                            contact_us: 'https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/hrPZttqO6Aya1728465770810650.jpg'
                        },
                        recommendProductions: [
                            {
                                "category_name": "工业数据中台",
                                "create_time": "2022-07-14 13:39:44",
                                "publish_status_name": "已发布",
                                "category_names": "工业PaaS-工业数据中台",
                                "product_code": "IDMP",
                                "product_name": "工业数据中台",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/MOZRHT2jQYMq1723184081086599.png",
                                "product_desc": "浪潮工业数据中台(IDM)是面向工业领域的大数据治理与管理基础创新平台，具备可视化数据资产、智能化数据运营、行业级主数据管理、零代码数据治理、多源异构数据集成等五大核心能力，能够快速满足工业企业不同的数据治理场景，同时满足工业企业对数据处理快速实施的需要，可适应用户在不同时期的不同数据管理要求。",
                                "update_time": "2025-08-06 10:55:34",
                                "product_seq": 10,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 183,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "身份安全",
                                "create_time": "2021-09-01 19:52:31",
                                "publish_status_name": "已发布",
                                "category_names": "工业通信-身份安全,工业PaaS-身份管理",
                                "product_code": "IDaaS",
                                "product_name": "统一身份认证",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/7LCE4IRV9lWa1723453665731833.png",
                                "product_desc": "提供统一身份、统一认证、统一授权、安全审计等能力，支持SAML、OAuth2.0、CAS、JWT等常见的认证协议，实现了企业应用集成、跨域单点登录、用户生命周期管理等功能。企业仅需进行简单配置，改动十几行代码，即可实现应用与统一身份认证中心的打通，实现应用跳转的无缝衔接。在提高工作效率、体验的同时，也可降低用户账号密码泄漏的风险。",
                                "update_time": "2024-08-12 17:07:47",
                                "product_seq": 30,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "product_id": 48,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "可视化设计",
                                "create_time": "2022-07-07 15:39:32",
                                "publish_status_name": "已发布",
                                "category_names": "工业PaaS-可视化设计",
                                "product_code": "YYDP",
                                "product_name": "大屏设计系统",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/3A1uttvYGhG41723453693150698.png",
                                "product_desc": "运营大屏是制作可视化运营大屏的有效工具，提供自由布局和自定义样式能力，基于丰富的图表组件，开箱即用、零代码操作，即可实现视觉呈现丰富大屏快速搭建，降低大屏开发成本，使决策者能随时随地掌控业务动态，让每个决策都有数据支撑。",
                                "update_time": "2024-08-12 17:08:14",
                                "product_seq": 40,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 180,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "工业数字孪生",
                                "create_time": "2022-09-01 10:19:30",
                                "publish_status_name": "已发布",
                                "category_names": "工业PaaS-工业数字孪生",
                                "product_code": "GYSZLS",
                                "product_name": "工业数字孪生",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/Q61h42n8QN2E1723184243512586.png",
                                "product_desc": "浪潮云洲工业数字孪生产品是一款低代码的数字孪生场景建设平台，能够实现不同工业应用场景的可视化、实景化及虚拟仿真，如智慧设备、智慧产线、智慧车间、智慧工厂等业务，帮助企业优化产品设计与开发过程、提升质量、提高资源利用率等。支持融合工业大数据、物联网、机理模型、标识解析、人工智能等各类信息技术，实现工业数字空间全业务流程闭环优化。",
                                "update_time": "2025-10-20 14:42:35",
                                "product_seq": 60,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 236,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "工业数据智能",
                                "create_time": "2022-07-25 15:29:40",
                                "publish_status_name": "已发布",
                                "category_names": "工业PaaS-工业数据智能",
                                "product_code": "gymxkmh",
                                "product_name": "工业模型门户",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1690849533863255.png",
                                "product_desc": "工业模型库门户提供浪潮云洲工业模型库对外展示窗口，具备模型分类检索、详情展示及在线试用功能，工业模型库包含数据科学、行业机理、设计仿真、业务流程四类模型，涵盖钢铁、采矿、食品、能源、装备制造、电子信息等多个行业。",
                                "update_time": "2024-09-02 08:59:37",
                                "product_seq": 70,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 185,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "生产制造",
                                "create_time": "2022-08-31 16:18:34",
                                "publish_status_name": "已发布",
                                "category_names": "工业软件-生产制造",
                                "product_code": "zlm",
                                "product_name": "质量码服务系统",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/B9y2THjz6b8F1723187759930336.png",
                                "product_desc": "基于浪潮云洲工业互联网平台、工业互联网标识解析体系，质量码产品研发部打造的质量码产品线服务产品，作为工业互联网平台上层应用，综合运用云计算、大数据、区块链、标识解析等技术，以一物一码为载体，面向目标用户提供信息化的一二三产融合解决方案，对接标识解析体系、工业安全操作系统、大数据中台提供业务数据支撑，上层服务企业、园区、产业的智能制造及供应链体系。建立一二三产融合数字化运营模式，实施“三品战略”：一产管“品种”，二产控“品质”，三产建“品牌”。",
                                "update_time": "2024-08-09 15:16:04",
                                "product_seq": 75,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0,
                                "product_id": 230,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "工业应用",
                                "create_time": "2021-11-20 17:06:14",
                                "publish_status_name": "已发布",
                                "category_names": "工业通信-工业应用",
                                "product_code": "GSCloud",
                                "product_name": "大型数字化平台GSCloud",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1690849533863255.png",
                                "product_desc": "浪潮GSCloud实现云、边、端多网融合，实现人、机器和业务网络的实时互联与协同，全面涵盖企业人、财、物、产、供、销全方面管理。实时整合云计算、边缘计算、智能设备端的企业组织数据、互联网数据、物联网数据，实现人、设备和业务网络的实时互联，利用海量数据重塑业务模式，优化制造流程和资源配置，为客户提供更多价值。",
                                "update_time": "2023-04-07 09:29:39",
                                "product_seq": 470,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "product_id": 155,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "区块链",
                                "create_time": "2021-09-01 19:14:23",
                                "publish_status_name": "已发布",
                                "category_names": "工业通信-区块链",
                                "product_code": "IBES",
                                "product_name": "区块链引擎服务（IBES）",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1690849533863255.png",
                                "product_desc": "提供基于Kubernetes部署的区块链基础设施服务，可一键部署多节点区块链网络，使用户可以通过客户端访问并管理该网络，降低用户使用区块链门槛",
                                "update_time": "2023-04-07 09:39:57",
                                "product_seq": 540,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "product_id": 43,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            },
                            {
                                "category_name": "人工智能",
                                "create_time": "2021-09-01 19:05:16",
                                "publish_status_name": "已发布",
                                "category_names": "工业通信-人工智能",
                                "product_code": "IntelligentConversation",
                                "product_name": "智能对话",
                                "product_img": "https://uoc.oss.sd-jn-scyd-gyhlwzq-icp.inspurcloudoss.com/uoc/1690849533863255.png",
                                "product_desc": "智能对话基于自然语言理解、知识抽取、机器学习等关键技术，提供知识管理工具、对话引擎、数据统计及分析和开发者工具，精准理解用户对话意图和关键信息，支持用户快速创建个性化智能对话系统",
                                "update_time": "2023-04-07 09:40:01",
                                "product_seq": 550,
                                "banner_setting": "{\"banner_bg_Color\":\"#24252B\",\"banner_font_Color\":\"#24252B\"}",
                                "price": 0.01,
                                "product_id": 42,
                                "is_recommend": "1",
                                "is_free": "1",
                                "jump_type": "0",
                                "publish_status": "1"
                            }
                        ],
                        friendlyLinks: [
                            {
                                "name": "工业和信息化部",
                                "url": "http://www.miit.gov.cn/"
                            },
                            {
                                "name": "中国信息通信研究院",
                                "url": "http://www.caict.ac.cn/"
                            },
                            {
                                "name": "工业互联网产业联盟",
                                "url": "http://www.aii-alliance.org/"
                            },
                            {
                                "name": "浪潮官网",
                                "url": "https://www.inspur.com/"
                            },
                            {
                                "name": "浪潮云官网",
                                "url": "https://cloud.inspur.com/"
                            },
                            {
                                "name": "工业互联网（工信部)",
                                "url": "https://www.miit.gov.cn/ztzl/rdzt/gyhlw/index.html"
                            }
                        ]
                    }
                },
                message:'获取信息成功'
            }
        }
        return {
            code: 200,
            data: '未知的登录模式',
            message: 'ok'
        }
    } catch (error) {
        console.error('获取网站配置失败:', error)

        // 发生错误时返回默认配置
        return {
            code: 500,
            data: defaultSiteConfig,
            message: `获取网站配置失败，${JSON.stringify(error)}`
        }
    }
})
