<template>
    <div class="history-page">
        <!-- 页面标题 -->
        <div class="page-header">
            <div class="page-header-content">
                <h1 class="page-title">浏览历史</h1>
                <p class="page-desc">记录您浏览过的政策、文档和技术文章</p>
            </div>
        </div>

        <!-- 主要内容区 -->
        <div class="main-container">
            <!-- 左侧筛选区 -->
            <aside class="filter-sidebar">
                <!-- 类型筛选 -->
                <div class="filter-section">
                    <h3 class="filter-title">资源类型</h3>
                    <div class="filter-options">
                        <div
                            v-for="type in typeOptions"
                            :key="type.value"
                            class="filter-option"
                            :class="{ active: filters.type === type.value }"
                            @click="filters.type = filters.type === type.value ? '' : type.value"
                        >
                            {{ type.label }}
                        </div>
                    </div>
                </div>

                <!-- 日期范围 -->
                <div class="filter-section">
                    <h3 class="filter-title">日期范围</h3>
                    <div class="date-range">
                        <input
                            v-model="filters.startDate"
                            type="date"
                            class="date-input"
                        />
                        <span class="date-separator">至</span>
                        <input
                            v-model="filters.endDate"
                            type="date"
                            class="date-input"
                        />
                    </div>
                </div>

                <div class="filter-actions">
                    <button class="reset-btn" @click="resetFilters">重置筛选</button>
                    <button class="clear-btn" @click="clearAllHistory">清空全部历史</button>
                </div>
            </aside>

            <!-- 右侧内容区 -->
            <main class="content-area">
                <!-- 历史列表 -->
                <div class="history-list">
                    <div
                        v-for="history in historyList"
                        :key="history.historyId"
                        class="history-card"
                    >
                        <div class="history-card-header">
                            <span class="resource-type" :class="history.type">
                                {{ getTypeLabel(history.type) }}
                            </span>
                            <span class="history-date">{{ formatDate(history.viewedAt) }}</span>
                        </div>

                        <h3 class="history-title" @click="goToResource(history.type, history.resource.id)">
                            {{ history.resource.title }}
                        </h3>

                        <div v-if="history.viewDuration" class="history-duration">
                            ⏱️ 浏览时长：{{ formatDuration(history.viewDuration) }}
                        </div>

                        <div class="history-actions">
                            <button class="action-btn" @click="goToResource(history.type, history.resource.id)">
                                查看详情
                            </button>
                            <button class="delete-btn" @click="deleteHistory(history.historyId)">
                                删除
                            </button>
                        </div>
                    </div>

                    <!-- 空状态 -->
                    <div v-if="historyList.length === 0 && !loading" class="empty-state">
                        <div class="empty-icon">📜</div>
                        <h3 class="empty-title">暂无浏览历史</h3>
                        <p class="empty-desc">快去探索精彩的内容吧~</p>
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
import { ref, reactive, onMounted } from 'vue'
import { useUser } from '~/composables/useUser'

const { getHistory, clearHistory } = useUser()

// 类型选项
const typeOptions = [
    { value: 'all', label: '全部' },
    { value: 'policy', label: '📄 政策' },
    { value: 'knowledge', label: '📚 知识文档' },
    { value: 'post', label: '📝 实践分享' },
    { value: 'question', label: '❓ 技术问答' }
]

// 筛选条件
const filters = reactive({
    type: '',
    startDate: '',
    endDate: ''
})

// 数据状态
const historyList = ref<any[]>([])
const loading = ref(false)
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

// 方法
const loadHistory = async () => {
    loading.value = true
    try {
        const params: any = {
            page: currentPage.value,
            pageSize: pageSize.value
        }
        if (filters.type && filters.type !== 'all') {
            params.type = filters.type
        }
        if (filters.startDate) {
            params.startDate = filters.startDate
        }
        if (filters.endDate) {
            params.endDate = filters.endDate
        }
        const { data, code } = await getHistory(params)
        if (code === 200 && data) {
            historyList.value = (data as any).list || []
            total.value = (data as any).total || 0
        }
    } catch (error) {
        console.error('加载浏览历史失败:', error)
    } finally {
        loading.value = false
    }
}

const resetFilters = () => {
    filters.type = ''
    filters.startDate = ''
    filters.endDate = ''
    currentPage.value = 1
    loadHistory()
}

const clearAllHistory = async () => {
    try {
        await clearHistory({})
        ElMessage.success('已清空全部浏览历史')
        loadHistory()
    } catch (error) {
        console.error('清空历史失败:', error)
        ElMessage.error('操作失败')
    }
}

const deleteHistory = async (historyId: string) => {
    try {
        await clearHistory({ historyIds: [historyId] })
        ElMessage.success('已删除')
        loadHistory()
    } catch (error) {
        console.error('删除历史失败:', error)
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

const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN') + ' ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

const formatDuration = (seconds: number) => {
    if (seconds < 60) return `${seconds}秒`
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}分${secs}秒`
}

const handleSizeChange = (size: number) => {
    pageSize.value = size
    loadHistory()
}

const handleCurrentChange = (page: number) => {
    currentPage.value = page
    loadHistory()
}

onMounted(() => {
    loadHistory()
})
</script>

<style scoped>
.history-page {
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
.filter-sidebar {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    height: fit-content;
}

.filter-section {
    margin-bottom: 24px;
    padding-bottom: 24px;
    border-bottom: 1px solid #f0f0f0;
}

.filter-section:last-of-type {
    border-bottom: none;
    padding-bottom: 0;
}

.filter-title {
    font-size: 14px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 12px;
}

.filter-options {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.filter-option {
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
}

.filter-option:hover {
    background: #f0f3ff;
    color: #667eea;
}

.filter-option.active {
    background: #667eea;
    color: white;
    font-weight: 500;
}

.date-range {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.date-input {
    padding: 10px 12px;
    border: 1px solid #d9d9d9;
    border-radius: 6px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
}

.date-input:focus {
    border-color: #667eea;
}

.date-separator {
    text-align: center;
    color: #8c8c8c;
}

.filter-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.reset-btn,
.clear-btn {
    padding: 10px;
    border-radius: 6px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
}

.reset-btn {
    background: white;
    color: #666;
    border: 1px solid #d9d9d9;
}

.reset-btn:hover {
    border-color: #667eea;
    color: #667eea;
}

.clear-btn {
    background: #fff1f0;
    color: #ff4d4f;
    border: 1px solid #ff4d4f;
}

.clear-btn:hover {
    background: #ff4d4f;
    color: white;
}

/* 内容区域 */
.content-area {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

/* 历史列表 */
.history-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.history-card {
    padding: 20px;
    background: #f9fafb;
    border-radius: 10px;
    border: 1px solid #f0f0f0;
    transition: all 0.2s;
}

.history-card:hover {
    border-color: #667eea;
    background: #f0f3ff;
}

.history-card-header {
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

.history-date {
    font-size: 13px;
    color: #8c8c8c;
}

.history-title {
    font-size: 17px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 12px;
    cursor: pointer;
    transition: color 0.2s;
}

.history-title:hover {
    color: #667eea;
}

.history-duration {
    font-size: 13px;
    color: #8c8c8c;
    margin-bottom: 16px;
}

.history-actions {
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

.delete-btn {
    padding: 10px 20px;
    background: white;
    color: #ff4d4f;
    border: 1px solid #ff4d4f;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.delete-btn:hover {
    background: #ff4d4f;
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

    .filter-sidebar {
        display: none;
    }

    .history-card-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }
}
</style>
