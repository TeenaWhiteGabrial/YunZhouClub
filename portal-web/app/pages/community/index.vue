<template>
    <div class="community-page">
        <!-- 页面标题 -->
        <div class="page-header">
            <div class="page-header-content">
                <h1 class="page-title">技术交流</h1>
                <p class="page-desc">分享技术实践，探讨技术难题，共同成长进步</p>
            </div>
        </div>

        <!-- 主要内容区 -->
        <div class="main-container">
            <!-- 左侧筛选区 -->
            <aside class="filter-sidebar">
                <!-- 模块切换 -->
                <div class="module-tabs">
                    <div
                        class="module-tab"
                        :class="{ active: currentModule === 'posts' }"
                        @click="switchModule('posts')"
                    >
                        📝 实践分享
                    </div>
                    <div
                        class="module-tab"
                        :class="{ active: currentModule === 'questions' }"
                        @click="switchModule('questions')"
                    >
                        ❓ 技术问答
                    </div>
                </div>

                <!-- 标签筛选 -->
                <div class="filter-section">
                    <h3 class="filter-title">热门标签</h3>
                    <div class="tag-cloud">
                        <div
                            v-for="tag in hotTags"
                            :key="tag.id"
                            class="tag-item"
                            :class="{ active: filters.tagId === tag.id }"
                            @click="toggleTag(tag.id)"
                        >
                            {{ tag.name }}
                        </div>
                    </div>
                </div>

                <!-- 排序方式 -->
                <div class="filter-section">
                    <h3 class="filter-title">排序方式</h3>
                    <div class="filter-options">
                        <div
                            v-for="sort in sortOptions"
                            :key="sort.value"
                            class="filter-option"
                            :class="{ active: filters.sortBy === sort.value }"
                            @click="filters.sortBy = sort.value"
                        >
                            {{ sort.label }}
                        </div>
                    </div>
                </div>

                <div class="filter-actions">
                    <button class="reset-btn" @click="resetFilters">重置筛选</button>
                </div>
            </aside>

            <!-- 右侧内容区 -->
            <main class="content-area">
                <!-- 顶部操作栏 -->
                <div class="toolbar">
                    <div class="search-box-wrapper">
                        <input
                            v-model="searchKeyword"
                            type="text"
                            class="search-input"
                            :placeholder="currentModule === 'posts' ? '搜索文章标题、摘要...' : '搜索问题...'"
                            @keyup.enter="handleSearch"
                        />
                        <button class="search-btn" @click="handleSearch">搜索</button>
                    </div>
                    <div class="toolbar-actions">
                        <div class="result-info">
                            共找到 <span class="highlight">{{ total }}</span> 条内容
                        </div>
                    </div>
                </div>

                <!-- 实践分享列表 -->
                <template v-if="currentModule === 'posts'">
                    <div class="post-list">
                        <div
                            v-for="post in postList"
                            :key="post.id"
                            class="post-card"
                            @click="goToPostDetail(post.id)"
                        >
                            <div class="post-card-header">
                                <h3 class="post-card-title">{{ post.title }}</h3>
                                <div class="post-actions">
                                    <span class="action-icon" title="浏览">
                                        👁 {{ formatNumber(post.viewCount) }}
                                    </span>
                                    <span class="action-icon" title="点赞">
                                        ❤️ {{ formatNumber(post.likeCount) }}
                                    </span>
                                    <span class="action-icon" title="评论">
                                        💬 {{ post.commentCount }}
                                    </span>
                                </div>
                            </div>
                            <div class="post-card-meta">
                                <div class="author-info">
                                    <span class="author-avatar">{{ post.author.nickname.charAt(0) }}</span>
                                    <span class="author-name">{{ post.author.nickname }}</span>
                                </div>
                                <span class="post-date">{{ formatDate(post.publishedAt) }}</span>
                            </div>
                            <p class="post-summary">{{ post.summary }}</p>
                            <div class="post-tags">
                                <span
                                    v-for="tag in post.tags"
                                    :key="tag.id"
                                    class="post-tag"
                                >
                                    # {{ tag.name }}
                                </span>
                            </div>
                        </div>

                        <!-- 空状态 -->
                        <div v-if="postList.length === 0 && !loading" class="empty-state">
                            <div class="empty-icon">📝</div>
                            <p class="empty-text">暂无实践分享</p>
                            <button class="reset-btn" @click="resetFilters">清除筛选条件</button>
                        </div>

                        <!-- 加载状态 -->
                        <div v-if="loading" class="loading-state">
                            <div class="loading-spinner">加载中...</div>
                        </div>
                    </div>
                </template>

                <!-- 问答列表 -->
                <template v-if="currentModule === 'questions'">
                    <!-- 状态筛选 -->
                    <div class="status-filter">
                        <div
                            v-for="status in statusOptions"
                            :key="status.value"
                            class="status-option"
                            :class="{ active: filters.status === status.value }"
                            @click="filters.status = filters.status === status.value ? '' : status.value"
                        >
                            {{ status.label }}
                        </div>
                    </div>

                    <div class="question-list">
                        <div
                            v-for="question in questionList"
                            :key="question.id"
                            class="question-card"
                            @click="goToQuestionDetail(question.id)"
                        >
                            <div class="question-card-header">
                                <div class="question-status" :class="question.status">
                                    {{ getStatusLabel(question.status) }}
                                </div>
                                <h3 class="question-card-title">{{ question.title }}</h3>
                            </div>
                            <div class="question-card-meta">
                                <div class="author-info">
                                    <span class="author-avatar">{{ question.author.nickname.charAt(0) }}</span>
                                    <span class="author-name">{{ question.author.nickname }}</span>
                                </div>
                                <span class="question-date">{{ formatDate(question.createdAt) }}</span>
                            </div>
                            <p class="question-summary">{{ question.summary }}</p>
                            <div class="question-tags">
                                <span
                                    v-for="tag in question.tags"
                                    :key="tag.id"
                                    class="question-tag"
                                >
                                    # {{ tag.name }}
                                </span>
                            </div>
                            <div class="question-card-footer">
                                <span class="question-stats">
                                    <span>👁 {{ formatNumber(question.viewCount) }}</span>
                                    <span>💬 {{ question.answerCount }} 回答</span>
                                </span>
                            </div>
                        </div>

                        <!-- 空状态 -->
                        <div v-if="questionList.length === 0 && !loading" class="empty-state">
                            <div class="empty-icon">❓</div>
                            <p class="empty-text">暂无技术问题</p>
                            <button class="reset-btn" @click="resetFilters">清除筛选条件</button>
                        </div>

                        <!-- 加载状态 -->
                        <div v-if="loading" class="loading-state">
                            <div class="loading-spinner">加载中...</div>
                        </div>
                    </div>
                </template>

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
import { ref, reactive, computed, onMounted } from 'vue'
import { useCommunity } from '~/composables/useCommunity'

const { getPostList, getQuestionList, getHotTags } = useCommunity()

// 当前模块
const currentModule = ref<'posts' | 'questions'>('posts')

// 筛选条件
const filters = reactive({
    tagId: '',
    status: '',
    sortBy: 'latest',
    keyword: '',
    page: 1,
    pageSize: 10
})

// 搜索关键词
const searchKeyword = ref('')

// 数据状态
const postList = ref<any[]>([])
const questionList = ref<any[]>([])
const hotTags = ref<any[]>([])
const loading = ref(false)
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

// 排序选项
const sortOptions = [
    { value: 'latest', label: '最新发布' },
    { value: 'hot', label: '最热门' },
    { value: 'viewCount', label: '最多浏览' }
]

// 状态选项
const statusOptions = [
    { value: 'open', label: '🔓 未解决' },
    { value: 'answered', label: '✅ 已回答' },
    { value: 'resolved', label: '🏆 已采纳' }
]

// 方法
const switchModule = (module: 'posts' | 'questions') => {
    currentModule.value = module
    filters.tagId = ''
    filters.status = ''
    filters.sortBy = 'latest'
    filters.page = 1
    currentPage.value = 1
    loadData()
}

const toggleTag = (tagId: string) => {
    filters.tagId = filters.tagId === tagId ? '' : tagId
    loadData()
}

const handleSearch = () => {
    filters.keyword = searchKeyword.value
    filters.page = 1
    currentPage.value = 1
    loadData()
}

const resetFilters = () => {
    filters.tagId = ''
    filters.status = ''
    filters.sortBy = 'latest'
    filters.keyword = ''
    searchKeyword.value = ''
    filters.page = 1
    currentPage.value = 1
    loadData()
}

const loadData = async () => {
    loading.value = true
    try {
        const params = {
            ...filters,
            page: currentPage.value,
            pageSize: pageSize.value
        }

        if (currentModule.value === 'posts') {
            const { data, code } = await getPostList(params)
            if (code === 200 && data) {
                postList.value = (data as any).list || []
                total.value = (data as any).total || 0
            }
        } else {
            const { data, code } = await getQuestionList(params)
            if (code === 200 && data) {
                questionList.value = (data as any).list || []
                total.value = (data as any).total || 0
            }
        }
    } catch (error) {
        console.error('加载数据失败:', error)
    } finally {
        loading.value = false
    }
}

const loadHotTags = async () => {
    const { data, code } = await getHotTags(20)
    if (code === 200 && data) {
        hotTags.value = data || []
    }
}

const handleSizeChange = (size: number) => {
    pageSize.value = size
    loadData()
}

const handleCurrentChange = (page: number) => {
    currentPage.value = page
    loadData()
}

const goToPostDetail = (id: string) => {
    navigateTo(`/community/post/${id}`)
}

const goToQuestionDetail = (id: string) => {
    navigateTo(`/community/question/${id}`)
}

const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN')
}

const formatNumber = (num: number) => {
    return num >= 1000 ? `${(num / 1000).toFixed(1)}k` : num.toString()
}

const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
        open: '未解决',
        answered: '已回答',
        resolved: '已采纳'
    }
    return labels[status] || status
}

onMounted(async () => {
    await Promise.all([
        loadHotTags(),
        loadData()
    ])
})
</script>

<style scoped>
.community-page {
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

/* 筛选侧边栏 */
.filter-sidebar {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    height: fit-content;
}

/* 模块切换 */
.module-tabs {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 24px;
    padding-bottom: 24px;
    border-bottom: 1px solid #f0f0f0;
}

.module-tab {
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
    font-weight: 500;
    text-align: center;
}

.module-tab:hover {
    background: #f0f3ff;
    color: #667eea;
}

.module-tab.active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

/* 标签云 */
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

.tag-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.tag-item {
    padding: 6px 12px;
    background: #f5f7fa;
    border-radius: 6px;
    font-size: 13px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
}

.tag-item:hover {
    background: #e8f0ff;
    color: #667eea;
}

.tag-item.active {
    background: #667eea;
    color: white;
}

/* 筛选选项 */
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

.filter-actions {
    padding-top: 16px;
    border-top: 1px solid #f0f0f0;
}

.reset-btn {
    width: 100%;
    padding: 10px;
    background: white;
    border: 1px solid #d9d9d9;
    border-radius: 6px;
    color: #666;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
}

.reset-btn:hover {
    border-color: #667eea;
    color: #667eea;
}

/* 内容区域 */
.content-area {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

/* 工具栏 */
.toolbar {
    background: white;
    border-radius: 12px;
    padding: 16px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.search-box-wrapper {
    display: flex;
    gap: 8px;
}

.search-input {
    width: 320px;
    padding: 10px 16px;
    border: 1px solid #d9d9d9;
    border-radius: 6px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
}

.search-input:focus {
    border-color: #667eea;
}

.search-btn {
    padding: 10px 24px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: transform 0.2s;
}

.search-btn:hover {
    transform: translateY(-2px);
}

.result-info {
    font-size: 14px;
    color: #8c8c8c;
}

.result-info .highlight {
    color: #667eea;
    font-weight: 600;
}

/* 状态筛选 */
.status-filter {
    background: white;
    border-radius: 12px;
    padding: 16px 20px;
    display: flex;
    gap: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.status-option {
    padding: 8px 16px;
    border-radius: 6px;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
    background: #f5f7fa;
}

.status-option:hover {
    background: #e8f0ff;
    color: #667eea;
}

.status-option.active {
    background: #667eea;
    color: white;
    font-weight: 500;
}

/* 文章列表 */
.post-list,
.question-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.post-card,
.question-card {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid transparent;
}

.post-card:hover,
.question-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    border-color: #667eea;
}

.post-card-header,
.question-card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
}

.post-card-title,
.question-card-title {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a1a;
    line-height: 1.4;
    flex: 1;
}

.post-actions,
.question-stats {
    display: flex;
    gap: 16px;
    font-size: 13px;
    color: #8c8c8c;
}

.action-icon {
    display: flex;
    align-items: center;
    gap: 4px;
}

.post-card-meta,
.question-card-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.author-info {
    display: flex;
    align-items: center;
    gap: 8px;
}

.author-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
}

.author-name {
    font-size: 14px;
    color: #666;
    font-weight: 500;
}

.post-date,
.question-date {
    font-size: 13px;
    color: #8c8c8c;
}

.post-summary,
.question-summary {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin-bottom: 12px;
}

.post-tags,
.question-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.post-tag,
.question-tag {
    background: #f0f3ff;
    color: #667eea;
    padding: 4px 12px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.question-card-footer {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid #f0f0f0;
}

.question-status {
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
    flex-shrink: 0;
}

.question-status.open {
    background: #fff1f0;
    color: #f5222d;
}

.question-status.answered {
    background: #fff7e6;
    color: #fa8c16;
}

.question-status.resolved {
    background: #f6ffed;
    color: #52c41a;
}

/* 空状态 */
.empty-state {
    text-align: center;
    padding: 60px 20px;
    background: white;
    border-radius: 12px;
}

.empty-icon {
    font-size: 64px;
    margin-bottom: 16px;
}

.empty-text {
    font-size: 16px;
    color: #8c8c8c;
    margin-bottom: 24px;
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
    background: white;
    border-radius: 12px;
    padding: 16px 20px;
    display: flex;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

/* 响应式 */
@media (max-width: 768px) {
    .main-container {
        grid-template-columns: 1fr;
    }

    .filter-sidebar {
        display: none;
    }

    .toolbar {
        flex-direction: column;
        gap: 12px;
    }

    .search-box-wrapper {
        width: 100%;
    }

    .search-input {
        flex: 1;
    }

    .status-filter {
        flex-wrap: wrap;
    }
}
</style>
