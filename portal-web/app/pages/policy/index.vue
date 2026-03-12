<template>
    <div class="policy-page">
        <!-- 页面标题 -->
        <div class="page-header">
            <div class="page-header-content">
                <h1 class="page-title">政策中心</h1>
                <p class="page-desc">聚合最新政策文件，支持多维度筛选和搜索</p>
            </div>
        </div>

        <!-- 主要内容区 -->
        <div class="main-container">
            <!-- 左侧筛选区 -->
            <aside class="filter-sidebar">
                <div class="filter-section">
                    <h3 class="filter-title">政策类别</h3>
                    <div class="filter-options">
                        <div
                            v-for="category in policyCategories"
                            :key="category.id"
                            class="filter-option"
                            :class="{ active: filters.categoryId === category.id }"
                            @click="selectCategory(category.id)"
                        >
                            {{ category.name }}
                        </div>
                    </div>
                </div>

                <div class="filter-section">
                    <h3 class="filter-title">地区</h3>
                    <div class="filter-options">
                        <div
                            v-for="region in regions"
                            :key="region.id"
                            class="filter-option"
                            :class="{ active: filters.region === region.name }"
                            @click="filters.region = region.name"
                        >
                            {{ region.name }}
                        </div>
                    </div>
                </div>

                <div class="filter-section">
                    <h3 class="filter-title">发布部门</h3>
                    <div class="filter-options">
                        <div
                            v-for="dept in departments"
                            :key="dept.id"
                            class="filter-option"
                            :class="{ active: filters.department === dept.name }"
                            @click="filters.department = dept.name"
                        >
                            {{ dept.name }}
                        </div>
                    </div>
                </div>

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
                <!-- 搜索和工具栏 -->
                <div class="toolbar">
                    <div class="search-box-wrapper">
                        <input
                            v-model="searchKeyword"
                            type="text"
                            class="search-input"
                            placeholder="搜索政策标题、发文号、摘要..."
                            @keyup.enter="handleSearch"
                        />
                        <button class="search-btn" @click="handleSearch">搜索</button>
                    </div>
                    <div class="result-info">
                        共找到 <span class="highlight">{{ total }}</span> 条政策
                    </div>
                </div>

                <!-- 政策列表 -->
                <div class="policy-list">
                    <div
                        v-for="policy in policyList"
                        :key="policy.id"
                        class="policy-card"
                        @click="goToDetail(policy.id)"
                    >
                        <div class="policy-card-header">
                            <h3 class="policy-card-title">{{ policy.title }}</h3>
                            <span
                                v-if="policy.hasInterpretation"
                                class="interpretation-tag"
                                title="关联解读"
                            >
                                📖 关联解读
                            </span>
                        </div>
                        <div class="policy-card-meta">
                            <span class="policy-doc-number">{{ policy.docNumber }}</span>
                            <span class="policy-department">{{ policy.department }}</span>
                            <span class="policy-date">{{ policy.publishDate }}</span>
                        </div>
                        <div class="policy-card-body">
                            <div class="policy-tags">
                                <span class="policy-category-tag">{{ policy.categoryName }}</span>
                                <span class="policy-region-tag">{{ policy.region }}</span>
                            </div>
                            <p class="policy-summary">{{ policy.summary }}</p>
                        </div>
                        <div class="policy-card-footer">
                            <span class="policy-stats">
                                <span>👁 {{ formatNumber(policy.viewCount) }}</span>
                                <span>📥 {{ formatNumber(policy.downloadCount) }}</span>
                            </span>
                            <span class="policy-more">查看详情 →</span>
                        </div>
                    </div>

                    <!-- 空状态 -->
                    <div v-if="policyList.length === 0 && !loading" class="empty-state">
                        <div class="empty-icon">📄</div>
                        <p class="empty-text">暂无相关政策</p>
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
import { ref, reactive, onMounted } from 'vue'
import { usePolicy } from '~/composables/usePolicy'

const { getPolicyList, getPolicyCategories, getDepartments } = usePolicy()

// 筛选条件
const filters = reactive({
    categoryId: '',
    region: '',
    department: '',
    keyword: '',
    sortBy: 'publishDate',
    sortOrder: 'desc' as 'asc' | 'desc',
    page: 1,
    pageSize: 10
})

// 搜索关键词
const searchKeyword = ref('')

// 数据状态
const policyList = ref<any[]>([])
const policyCategories = ref<any[]>([])
const departments = ref<any[]>([])
const loading = ref(false)
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

// 地区选项
const regions = [
    { id: 'r001', name: '全国' },
    { id: 'r002', name: '山东省' },
    { id: 'r003', name: '青岛市' },
    { id: 'r004', name: '济南市' }
]

// 排序选项
const sortOptions = [
    { value: 'publishDate', label: '最新发布' },
    { value: 'viewCount', label: '浏览次数' },
    { value: 'downloadCount', label: '下载次数' }
]

// 方法
const selectCategory = (categoryId: string) => {
    filters.categoryId = filters.categoryId === categoryId ? '' : categoryId
    loadPolicyList()
}

const handleSearch = () => {
    filters.keyword = searchKeyword.value
    filters.page = 1
    currentPage.value = 1
    loadPolicyList()
}

const resetFilters = () => {
    filters.categoryId = ''
    filters.region = ''
    filters.department = ''
    filters.keyword = ''
    searchKeyword.value = ''
    filters.sortBy = 'publishDate'
    filters.page = 1
    currentPage.value = 1
    loadPolicyList()
}

const loadPolicyList = async () => {
    loading.value = true
    try {
        const params: any = {
            ...filters,
            page: currentPage.value,
            pageSize: pageSize.value
        }
        const { data, code } = await getPolicyList(params)
        if (code === 200 && data) {
            policyList.value = (data as any).list || []
            total.value = (data as any).total || 0
        }
    } catch (error) {
        console.error('加载政策列表失败:', error)
    } finally {
        loading.value = false
    }
}

const loadCategories = async () => {
    const { data, code } = await getPolicyCategories()
    if (code === 200 && data) {
        policyCategories.value = data || []
    }
}

const loadDepartments = async () => {
    const { data, code } = await getDepartments()
    if (code === 200 && data) {
        departments.value = data || []
    }
}

const handleSizeChange = (size: number) => {
    pageSize.value = size
    loadPolicyList()
}

const handleCurrentChange = (page: number) => {
    currentPage.value = page
    loadPolicyList()
}

const goToDetail = (id: string) => {
    navigateTo(`/policy/${id}`)
}

const formatNumber = (num: number) => {
    return num >= 1000 ? `${(num / 1000).toFixed(1)}k` : num.toString()
}

onMounted(async () => {
    await Promise.all([
        loadCategories(),
        loadDepartments(),
        loadPolicyList()
    ])
})
</script>

<style scoped>
.policy-page {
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

/* 政策列表 */
.policy-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.policy-card {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid transparent;
}

.policy-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    border-color: #667eea;
}

.policy-card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
}

.policy-card-title {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a1a;
    line-height: 1.4;
    flex: 1;
}

.interpretation-tag {
    background: #fff7e6;
    color: #fa8c16;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
    flex-shrink: 0;
}

.policy-card-meta {
    display: flex;
    gap: 16px;
    font-size: 13px;
    color: #8c8c8c;
    margin-bottom: 12px;
}

.policy-card-body {
    margin-bottom: 16px;
}

.policy-tags {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
}

.policy-category-tag {
    background: #e8f0ff;
    color: #667eea;
    padding: 4px 12px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.policy-region-tag {
    background: #f6ffed;
    color: #52c41a;
    padding: 4px 12px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.policy-summary {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.policy-card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.policy-stats {
    display: flex;
    gap: 16px;
    font-size: 13px;
    color: #8c8c8c;
}

.policy-more {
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
