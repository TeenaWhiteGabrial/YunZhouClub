<template>
    <div class="notice-board">
        <div class="section-header">
            <div class="header-left">
                <h2 class="section-title">通知公告</h2>
                <span class="section-subtitle">官方最新发布的通知信息</span>
            </div>
            <NuxtLink to="/notice" class="view-all">
                查看更多
                <span class="arrow">→</span>
            </NuxtLink>
        </div>

        <div class="notice-list">
            <div
                v-for="notice in noticeList"
                :key="notice.id"
                class="notice-item"
                @click="goToDetail(notice.id)"
            >
                <div class="notice-icon">📢</div>
                <div class="notice-content">
                    <h3 class="notice-title">{{ notice.title }}</h3>
                    <div class="notice-meta">
                        <span class="notice-date">{{ formatDate(notice.publishDate) }}</span>
                        <span v-if="notice.department" class="notice-department">{{ notice.department }}</span>
                    </div>
                </div>
                <div class="notice-arrow">›</div>
            </div>
        </div>

        <div v-if="loading" class="loading-state">
            <div class="loading-spinner">加载中...</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

// TODO: 当有通知公告接口时，替换为实际调用
// import { useNotice } from '~/composables/useNotice'

const noticeList = ref<any[]>([
    {
        id: '1',
        title: '关于系统维护升级的通知',
        publishDate: '2026-03-10',
        department: '平台运营部'
    },
    {
        id: '2',
        title: '新功能上线：知识文档版本对比功能',
        publishDate: '2026-03-08',
        department: '产品部'
    },
    {
        id: '3',
        title: '关于春节期间服务安排的公告',
        publishDate: '2026-02-01',
        department: '平台运营部'
    },
    {
        id: '4',
        title: '平台用户协议更新说明',
        publishDate: '2026-01-25',
        department: '法务部'
    }
])

const loading = ref(false)

// const loadNotices = async () => {
//     loading.value = true
//     try {
//         // TODO: 调用通知公告接口
//         // const { data, code } = await getNotices()
//         // if (code.value === 200 && data.value) {
//         //     noticeList.value = data.value
//         // }
//     } catch (error) {
//         console.error('加载通知公告失败:', error)
//     } finally {
//         loading.value = false
//     }
// }

const goToDetail = (id: string) => {
    // TODO: 跳转到通知公告详情页
    navigateTo(`/notice/${id}`)
    ElMessage.info('通知公告详情页开发中')
}

const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN')
}

onMounted(() => {
    // loadNotices()
})
</script>

<style scoped>
.notice-board {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px solid #f0f0f0;
}

.header-left {
    display: flex;
    align-items: baseline;
    gap: 12px;
}

.section-title {
    font-size: 20px;
    font-weight: 700;
    color: #1a1a1a;
}

.section-subtitle {
    font-size: 14px;
    color: #8c8c8c;
}

.view-all {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 14px;
    color: #667eea;
    font-weight: 500;
    transition: all 0.2s;
}

.view-all:hover {
    gap: 8px;
}

.arrow {
    font-size: 18px;
    transition: transform 0.2s;
}

.view-all:hover .arrow {
    transform: translateX(4px);
}

.notice-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.notice-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
}

.notice-item:hover {
    background: #f9fafb;
}

.notice-icon {
    font-size: 24px;
    flex-shrink: 0;
}

.notice-content {
    flex: 1;
    min-width: 0;
}

.notice-title {
    font-size: 15px;
    font-weight: 500;
    color: #1a1a1a;
    margin-bottom: 6px;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.notice-meta {
    display: flex;
    gap: 12px;
    font-size: 13px;
    color: #8c8c8c;
}

.notice-department {
    color: #667eea;
}

.notice-arrow {
    font-size: 20px;
    color: #d9d9d9;
    transition: all 0.2s;
}

.notice-item:hover .notice-arrow {
    color: #667eea;
    transform: translateX(4px);
}

.loading-state {
    text-align: center;
    padding: 20px;
}

.loading-spinner {
    color: #667eea;
    font-size: 14px;
}
</style>
