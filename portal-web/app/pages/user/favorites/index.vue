<template>
    <div class="favorites-page">
        <!-- 页面标题 -->
        <div class="page-header">
            <div class="page-header-content">
                <h1 class="page-title">我的收藏</h1>
                <p class="page-desc">管理您收藏的政策、文档和技术文章</p>
            </div>
        </div>

        <!-- 主要内容区 -->
        <div class="main-container">
            <!-- 左侧导航 -->
            <aside class="favorites-sidebar">
                <nav class="favorites-nav">
                    <div
                        v-for="tab in typeTabs"
                        :key="tab.key"
                        class="nav-item"
                        :class="{ active: activeTab === tab.key }"
                        @click="switchType(tab.key)"
                    >
                        {{ tab.label }}
                    </div>
                </nav>

                <div class="favorites-info">
                    <div class="info-item">
                        <span class="info-label">收藏总数</span>
                        <span class="info-value">{{ total }}</span>
                    </div>
                </div>
            </aside>

            <!-- 右侧内容区 -->
            <main class="content-area">
                <!-- 收藏列表 -->
                <div class="favorites-list">
                    <div
                        v-for="favorite in favoriteList"
                        :key="favorite.favoriteId"
                        class="favorite-card"
                    >
                        <div class="favorite-card-header">
                            <span class="resource-type" :class="favorite.type">
                                {{ getTypeLabel(favorite.type) }}
                            </span>
                            <button class="remove-btn" @click="removeFavorite(favorite.favoriteId, favorite.type, favorite.resource.id)">
                                移除
                            </button>
                        </div>

                        <h3 class="favorite-title" @click="goToResource(favorite.type, favorite.resource.id)">
                            {{ favorite.resource.title }}
                        </h3>

                        <div class="favorite-meta">
                            <span v-if="getResourceMeta(favorite)" class="meta-item">
                                {{ getResourceMeta(favorite) }}
                            </span>
                            <span class="meta-item">📅 {{ formatDate(favorite.favoritedAt) }}</span>
                        </div>

                        <div class="favorite-actions">
                            <button class="action-btn" @click="goToResource(favorite.type, favorite.resource.id)">
                                查看详情
                            </button>
                        </div>
                    </div>

                    <!-- 空状态 -->
                    <div v-if="favoriteList.length === 0 && !loading" class="empty-state">
                        <div class="empty-icon">🤍</div>
                        <h3 class="empty-title">暂无收藏</h3>
                        <p class="empty-desc">快去发现并收藏你感兴趣的内容吧~</p>
                        <button class="explore-btn" @click="navigateTo('/policy')">浏览政策中心</button>
                    </div>

                    <!-- 加载状态 -->
                    <div v-if="loading" class="loading-state">
                        <div class="loading-spinner">加载中...</div>
                    </div>
                </div>

                <!-- 分页 -->
                <div v-if="total > pageSize" class="pagination-wrapper">
                    <el-pagination
                        v-model:current-page="currentPage"
                        v-model:page-size="pageSize"
                        :page-sizes="[10, 20, 50]"
                        :total="total"
                        layout="total, sizes, prev, pager, next, jumper"
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                    />
                </div>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUser } from '~/composables/useUser'

const { getFavorites, cancelFavorite } = useUser()

// 类型选项
const typeTabs = [
    { key: 'all', label: '全部收藏' },
    { key: 'policy', label: '📄 政策' },
    { key: 'knowledge', label: '📚 知识文档' },
    { key: 'post', label: '📝 实践分享' },
    { key: 'question', label: '❓ 技术问答' }
]

const activeTab = ref('all')

// 数据状态
const favoriteList = ref<any[]>([])
const loading = ref(false)
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

// 方法
const switchType = (type: string) => {
    activeTab.value = type
    currentPage.value = 1
    loadFavorites()
}

const loadFavorites = async () => {
    loading.value = true
    try {
        const params: any = {
            page: currentPage.value,
            pageSize: pageSize.value
        }
        if (activeTab.value !== 'all') {
            params.type = activeTab.value
        }
        const { data, code } = await getFavorites(params)
        if (code === 200 && data) {
            favoriteList.value = (data as any).list || []
            total.value = (data as any).total || 0
        }
    } catch (error) {
        console.error('加载收藏列表失败:', error)
    } finally {
        loading.value = false
    }
}

const removeFavorite = async (favoriteId: string, type: string, resourceId: string) => {
    try {
        await cancelFavorite({ type, resourceId })
        ElMessage.success('已取消收藏')
        loadFavorites()
    } catch (error) {
        console.error('取消收藏失败:', error)
        ElMessage.error('操作失败')
    }
}

const goToResource = (type: string, id: string) => {
    const routes: Record<string, string> = {
        policy: `/policy/${id}`,
        knowledge: `/knowledge/${id}`,
        post: `/community/post/${id}`,
        question: `/community/question/${id}`
    }
    navigateTo(routes[type] || '/')
}

const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
        policy: '政策',
        knowledge: '知识文档',
        post: '实践分享',
        question: '技术问答'
    }
    return labels[type] || type
}

const getResourceMeta = (favorite: any) => {
    const resource = favorite.resource
    if (favorite.type === 'policy' && resource.docNumber) {
        return `📄 ${resource.docNumber}`
    }
    if (favorite.type === 'knowledge' && resource.version) {
        return `🔖 ${resource.version}`
    }
    if (favorite.type === 'post' && resource.author) {
        return `✍️ ${resource.author.nickname}`
    }
    return null
}

const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN')
}

const handleSizeChange = (size: number) => {
    pageSize.value = size
    loadFavorites()
}

const handleCurrentChange = (page: number) => {
    currentPage.value = page
    loadFavorites()
}

onMounted(() => {
    loadFavorites()
})
</script>

<style scoped>
.favorites-page {
    min-height: 100vh;
    background: #f5f7fa;
    padding-bottom: 40px;
}

/* 页面标题 */
.page-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 40px 24px;
    margin-bottom: 24px;
}

.page-header-content {
    max-width: 1200px;
    margin: 0 auto;
}

.page-title {
    font-size: 32px;
    font-weight: 700;
    color: white;
    margin-bottom: 8px;
}

.page-desc {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.9);
}

/* 主容器 */
.main-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: grid;
    grid-template-columns: 240px 1fr;
    gap: 24px;
}

/* 左侧边栏 */
.favorites-sidebar {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.favorites-nav {
    background: white;
    border-radius: 12px;
    padding: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.nav-item {
    padding: 14px 20px;
    border-radius: 8px;
    font-size: 15px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
    font-weight: 500;
}

.nav-item:hover {
    background: #f0f3ff;
    color: #667eea;
}

.nav-item.active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

.favorites-info {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.info-item {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
}

.info-label {
    font-size: 14px;
    color: #8c8c8c;
}

.info-value {
    font-size: 18px;
    font-weight: 600;
    color: #667eea;
}

/* 内容区域 */
.content-area {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

/* 收藏列表 */
.favorites-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.favorite-card {
    padding: 20px;
    background: #f9fafb;
    border-radius: 10px;
    border: 1px solid #f0f0f0;
    transition: all 0.2s;
}

.favorite-card:hover {
    border-color: #667eea;
    background: #f0f3ff;
}

.favorite-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.resource-type {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 13px;
    font-weight: 500;
}

.resource-type.policy {
    background: #e8f0ff;
    color: #667eea;
}

.resource-type.knowledge {
    background: #f6ffed;
    color: #52c41a;
}

.resource-type.post {
    background: #fff7e6;
    color: #fa8c16;
}

.resource-type.question {
    background: #fff1f0;
    color: #f5222d;
}

.remove-btn {
    padding: 6px 14px;
    background: white;
    color: #ff4d4f;
    border: 1px solid #ff4d4f;
    border-radius: 6px;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
}

.remove-btn:hover {
    background: #ff4d4f;
    color: white;
}

.favorite-title {
    font-size: 17px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 12px;
    cursor: pointer;
    transition: color 0.2s;
}

.favorite-title:hover {
    color: #667eea;
}

.favorite-meta {
    display: flex;
    gap: 16px;
    font-size: 13px;
    color: #8c8c8c;
    margin-bottom: 16px;
}

.favorite-actions {
    display: flex;
    gap: 12px;
}

.action-btn {
    padding: 10px 20px;
    background: #f0f3ff;
    color: #667eea;
    border: 1px solid #667eea;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.action-btn:hover {
    background: #667eea;
    color: white;
}

/* 空状态 */
.empty-state {
    text-align: center;
    padding: 60px 20px;
}

.empty-icon {
    font-size: 64px;
    margin-bottom: 16px;
}

.empty-title {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 8px;
}

.empty-desc {
    font-size: 15px;
    color: #8c8c8c;
    margin-bottom: 24px;
}

.explore-btn {
    padding: 12px 32px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.2s;
}

.explore-btn:hover {
    transform: translateY(-2px);
}

/* 加载状态 */
.loading-state {
    text-align: center;
    padding: 40px 20px;
}

.loading-spinner {
    color: #667eea;
    font-size: 14px;
}

/* 分页 */
.pagination-wrapper {
    margin-top: 24px;
    padding-top: 24px;
    border-top: 1px solid #f0f0f0;
    display: flex;
    justify-content: center;
}

/* 响应式 */
@media (max-width: 768px) {
    .main-container {
        grid-template-columns: 1fr;
    }

    .favorites-sidebar {
        display: none;
    }
}
</style>
