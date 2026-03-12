<template>
    <div class="knowledge-page">
        <!-- 页面标题 -->
        <div class="page-header">
            <div class="page-header-content">
                <h1 class="page-title">知识中心</h1>
                <p class="page-desc">技术知识文档库，支持多维度分类筛选和搜索</p>
            </div>
        </div>

        <!-- 主要内容区 -->
        <div class="main-container">
            <!-- 左侧筛选区 -->
            <aside class="filter-sidebar">
                <!-- 分类维度切换 -->
                <div class="dimension-tabs">
                    <div
                        v-for="dim in dimensionOptions"
                        :key="dim.value"
                        class="dimension-tab"
                        :class="{ active: currentDimension === dim.value }"
                        @click="switchDimension(dim.value)"
                    >
                        {{ dim.label }}
                    </div>
                </div>

                <!-- 动态筛选项 -->
                <div class="filter-section">
                    <h3 class="filter-title">{{ currentDimensionLabel }}</h3>
                    <div class="filter-options">
                        <div
                            v-for="item in currentDimensionItems"
                            :key="item.id"
                            class="filter-option"
                            :class="{ active: isSelected(item.id) }"
                            @click="toggleFilter(item.id)"
                        >
                            {{ item.name }}
                        </div>
                    </div>
                </div>

                <!-- 文档类型筛选 -->
                <div class="filter-section">
                    <h3 class="filter-title">文档类型</h3>
                    <div class="filter-options">
                        <div
                            v-for="type in knowledgeCategories.docType"
                            :key="type.id"
                            class="filter-option"
                            :class="{ active: filters.docTypeId === type.id }"
                            @click="filters.docTypeId = filters.docTypeId === type.id ? '' : type.id"
                        >
                            {{ type.name }}
                        </div>
                    </div>
                </div>

                <!-- 权限级别筛选 -->
                <div class="filter-section">
                    <h3 class="filter-title">权限级别</h3>
                    <div class="filter-options">
                        <div
                            v-for="level in permissionLevels"
                            :key="level.value"
                            class="filter-option"
                            :class="{ active: filters.permissionLevel === level.value }"
                            @click="filters.permissionLevel = filters.permissionLevel === level.value ? '' : level.value"
                        >
                            {{ level.label }}
                        </div>
                    </div>
                </div>

                <div class="filter-actions">
                    <button class="reset-btn" @click="resetFilters">重置筛选</button>
                </div>
            </aside>

            <!-- 右侧内容区 -->
            <main class="content-area">
                <!-- 搜索和工具栏 -->
                <div class="toolbar">
                    <div class="search-box-wrapper">
                        <input
                            v-model="searchKeyword"
                            type="text"
                            class="search-input"
                            placeholder="搜索文档标题、内容..."
                            @keyup.enter="handleSearch"
                        />
                        <button class="search-btn" @click="handleSearch">搜索</button>
                    </div>
                    <div class="result-info">
                        共找到 <span class="highlight">{{ total }}</span> 篇文档
                    </div>
                </div>

                <!-- 知识列表 -->
                <div class="knowledge-list">
                    <div
                        v-for="knowledge in knowledgeList"
                        :key="knowledge.id"
                        class="knowledge-card"
                        @click="goToDetail(knowledge.id)"
                    >
                        <div class="knowledge-card-header">
                            <h3 class="knowledge-card-title">{{ knowledge.title }}</h3>
                            <span class="version-tag">{{ knowledge.version }}</span>
                        </div>
                        <div class="knowledge-card-meta">
                            <span class="knowledge-type">{{ knowledge.docTypeName }}</span>
                            <span v-if="knowledge.projectStageName" class="knowledge-stage">{{ knowledge.projectStageName }}</span>
                            <span v-if="knowledge.productModuleName" class="knowledge-module">{{ knowledge.productModuleName }}</span>
                            <span class="knowledge-author">{{ knowledge.author.nickname }}</span>
                            <span class="knowledge-date">{{ formatDate(knowledge.updatedAt) }}</span>
                        </div>
                        <div class="knowledge-card-body">
                            <div class="knowledge-tags">
                                <span
                                    v-for="techId in knowledge.techStackIds"
                                    :key="techId"
                                    class="knowledge-tech-tag"
                                >
                                    {{ getTechName(techId) }}
                                </span>
                            </div>
                            <div class="permission-badge" :class="knowledge.permissionLevel">
                                {{ getPermissionLevelName(knowledge.permissionLevel) }}
                            </div>
                            <div v-if="knowledge.hasAttachment" class="attachment-indicator">
                                📎 附件
                            </div>
                        </div>
                        <div class="knowledge-card-footer">
                            <span class="knowledge-stats">
                                <span>👁 {{ formatNumber(knowledge.viewCount) }}</span>
                                <span>📥 {{ formatNumber(knowledge.downloadCount) }}</span>
                            </span>
                            <span class="knowledge-more">查看详情 →</span>
                        </div>
                    </div>

                    <!-- 空状态 -->
                    <div v-if="knowledgeList.length === 0 && !loading" class="empty-state">
                        <div class="empty-icon">📄</div>
                        <p class="empty-text">暂无相关文档</p>
                        <button class="reset-btn" @click="resetFilters">清除筛选条件</button>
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
import { ref, reactive, computed, onMounted } from 'vue'
import { useKnowledge } from '~/composables/useKnowledge'
import type { CategoryItem } from '~~/shared/types/knowledge'

const { getKnowledgeList, getKnowledgeCategories } = useKnowledge()

// 维度选项
const dimensionOptions = [
    { value: 'projectStage', label: '项目阶段' },
    { value: 'productModule', label: '产品模块' },
    { value: 'techStack', label: '技术栈' },
    { value: 'language', label: '编程语言' }
]

// 权限级别选项
const permissionLevels = [
    { value: 'developer', label: '开发者' },
    { value: 'engineer', label: '工程师' },
    { value: 'admin', label: '管理员' }
]

// 当前维度
const currentDimension = ref('projectStage')

// 筛选条件
const filters = reactive({
    projectStageId: '',
    productModuleId: '',
    techStackId: '',
    languageId: '',
    docTypeId: '',
    permissionLevel: '',
    keyword: '',
    page: 1,
    pageSize: 10
})

// 搜索关键词
const searchKeyword = ref('')

// 数据状态
const knowledgeList = ref<any[]>([])
const knowledgeCategories = ref<any>({})
const loading = ref(false)
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

// 计算当前维度标签
const currentDimensionLabel = computed(() => {
    return dimensionOptions.find(d => d.value === currentDimension.value)?.label || ''
})

// 计算当前维度筛选项
const currentDimensionItems = computed(() => {
    return knowledgeCategories.value[currentDimension.value] || []
})

// 方法
const switchDimension = (dimension: string) => {
    currentDimension.value = dimension
    // 切换维度时清空对应的筛选条件
    filters.projectStageId = ''
    filters.productModuleId = ''
    filters.techStackId = ''
    filters.languageId = ''
    loadKnowledgeList()
}

const isSelected = (id: string) => {
    const filterKey = currentDimension.value + 'Id'
    return (filters as any)[filterKey] === id
}

const toggleFilter = (id: string) => {
    const filterKey = currentDimension.value + 'Id'
    ;(filters as any)[filterKey] = (filters as any)[filterKey] === id ? '' : id
    loadKnowledgeList()
}

const handleSearch = () => {
    filters.keyword = searchKeyword.value
    filters.page = 1
    currentPage.value = 1
    loadKnowledgeList()
}

const resetFilters = () => {
    filters.projectStageId = ''
    filters.productModuleId = ''
    filters.techStackId = ''
    filters.languageId = ''
    filters.docTypeId = ''
    filters.permissionLevel = ''
    filters.keyword = ''
    searchKeyword.value = ''
    filters.page = 1
    currentPage.value = 1
    loadKnowledgeList()
}

const loadKnowledgeList = async () => {
    loading.value = true
    try {
        const params: any = {
            ...filters,
            page: currentPage.value,
            pageSize: pageSize.value
        }
        // 移除空参数
        Object.keys(params).forEach(key => {
            if (params[key] === '' || params[key] === undefined) {
                delete params[key]
            }
        })
        const { data, code } = await getKnowledgeList(params)
        if (code === 200 && data) {
            knowledgeList.value = (data as any).list || []
            total.value = (data as any).total || 0
        }
    } catch (error) {
        console.error('加载知识列表失败:', error)
    } finally {
        loading.value = false
    }
}

const loadCategories = async () => {
    const { data, code } = await getKnowledgeCategories()
    if (code === 200 && data) {
        knowledgeCategories.value = data || {}
    }
}

const handleSizeChange = (size: number) => {
    pageSize.value = size
    loadKnowledgeList()
}

const handleCurrentChange = (page: number) => {
    currentPage.value = page
    loadKnowledgeList()
}

const goToDetail = (id: string) => {
    navigateTo(`/knowledge/${id}`)
}

const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN')
}

const formatNumber = (num: number) => {
    return num >= 1000 ? `${(num / 1000).toFixed(1)}k` : num.toString()
}

const getTechName = (techId: string) => {
    const tech = knowledgeCategories.value.techStack?.find((t: any) => t.id === techId)
    return tech?.name || ''
}

const getPermissionLevelName = (level: string) => {
    const levelMap: Record<string, string> = {
        developer: '开发者',
        engineer: '工程师',
        admin: '管理员'
    }
    return levelMap[level] || level
}

onMounted(async () => {
    await Promise.all([
        loadCategories(),
        loadKnowledgeList()
    ])
})
</script>

<style scoped>
.knowledge-page {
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
    grid-template-columns: 280px 1fr;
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

/* 维度切换 */
.dimension-tabs {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 24px;
    padding-bottom: 24px;
    border-bottom: 1px solid #f0f0f0;
}

.dimension-tab {
    padding: 10px 14px;
    border-radius: 8px;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
    font-weight: 500;
}

.dimension-tab:hover {
    background: #f0f3ff;
    color: #667eea;
}

.dimension-tab.active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

/* 筛选项 */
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

/* 知识列表 */
.knowledge-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.knowledge-card {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid transparent;
}

.knowledge-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    border-color: #667eea;
}

.knowledge-card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
}

.knowledge-card-title {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a1a;
    line-height: 1.4;
    flex: 1;
}

.version-tag {
    background: #f0f3ff;
    color: #667eea;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
    flex-shrink: 0;
}

.knowledge-card-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    font-size: 13px;
    color: #8c8c8c;
    margin-bottom: 12px;
}

.knowledge-type,
.knowledge-stage,
.knowledge-module,
.knowledge-author,
.knowledge-date {
    display: flex;
    align-items: center;
    gap: 4px;
}

.knowledge-card-body {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
}

.knowledge-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}

.knowledge-tech-tag {
    background: #e8f0ff;
    color: #667eea;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.permission-badge {
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.permission-badge.developer {
    background: #e8f0ff;
    color: #667eea;
}

.permission-badge.engineer {
    background: #fff7e6;
    color: #fa8c16;
}

.permission-badge.admin {
    background: #fff1f0;
    color: #f5222d;
}

.attachment-indicator {
    background: #f6ffed;
    color: #52c41a;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.knowledge-card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.knowledge-stats {
    display: flex;
    gap: 16px;
    font-size: 13px;
    color: #8c8c8c;
}

.knowledge-more {
    color: #667eea;
    font-size: 14px;
    font-weight: 500;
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
}
</style>
