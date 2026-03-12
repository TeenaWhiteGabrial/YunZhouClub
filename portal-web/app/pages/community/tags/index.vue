<template>
    <div class="tags-page">
        <!-- 页面标题 -->
        <div class="page-header">
            <div class="page-header-content">
                <h1 class="page-title">标签广场</h1>
                <p class="page-desc">探索技术标签，发现感兴趣的技术主题</p>
            </div>
        </div>

        <!-- 主要内容区 -->
        <div class="main-container">
            <!-- 搜索区 -->
            <div class="search-section">
                <div class="search-box">
                    <input
                        v-model="searchKeyword"
                        type="text"
                        class="search-input"
                        placeholder="搜索标签名称或描述..."
                        @keyup.enter="handleSearch"
                    />
                    <button class="search-btn" @click="handleSearch">搜索</button>
                </div>
                <div class="sort-options">
                    <span class="sort-label">排序：</span>
                    <span
                        v-for="sort in sortOptions"
                        :key="sort.value"
                        class="sort-item"
                        :class="{ active: sortBy === sort.value }"
                        @click="sortBy = sort.value"
                    >
                        {{ sort.label }}
                    </span>
                </div>
            </div>

            <!-- 热门标签 -->
            <div v-if="hotTags.length > 0" class="hot-tags-section">
                <h2 class="section-title">🔥 热门标签</h2>
                <div class="hot-tag-list">
                    <div
                        v-for="tag in hotTags"
                        :key="tag.id"
                        class="hot-tag-item"
                        @click="goToTag(tag)"
                    >
                        <div class="hot-tag-info">
                            <span class="hot-tag-name">{{ tag.name }}</span>
                            <span class="hot-tag-desc">{{ tag.description }}</span>
                        </div>
                        <div class="hot-tag-stats">
                            <span class="stat-item">📝 {{ tag.postCount || 0 }}</span>
                            <span class="stat-item">❓ {{ tag.questionCount || 0 }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 标签列表 -->
            <div class="tags-list-section">
                <h2 class="section-title">📚 全部标签</h2>
                <div class="tags-grid">
                    <div
                        v-for="tag in tagList"
                        :key="tag.id"
                        class="tag-card"
                        @click="goToTag(tag)"
                    >
                        <div class="tag-card-header">
                            <h3 class="tag-card-name">{{ tag.name }}</h3>
                        </div>
                        <p v-if="tag.description" class="tag-card-desc">{{ tag.description }}</p>
                        <div class="tag-card-footer">
                            <span class="tag-card-stat">📝 {{ tag.postCount || 0 }} 文章</span>
                            <span class="tag-card-stat">❓ {{ tag.questionCount || 0 }} 问题</span>
                        </div>
                    </div>

                    <!-- 空状态 -->
                    <div v-if="tagList.length === 0 && !loading" class="empty-state">
                        <div class="empty-icon">🏷️</div>
                        <p class="empty-text">暂无标签</p>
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
                        :page-sizes="[20, 50, 100]"
                        :total="total"
                        layout="total, sizes, prev, pager, next, jumper"
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                    />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCommunity } from '~/composables/useCommunity'

const { getTagList, getHotTags } = useCommunity()

// 搜索相关
const searchKeyword = ref('')
const sortBy = ref('count')

// 数据状态
const hotTags = ref<any[]>([])
const tagList = ref<any[]>([])
const loading = ref(false)
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(20)

// 排序选项
const sortOptions = [
    { value: 'count', label: '使用频率' },
    { value: 'name', label: '字母顺序' }
]

// 方法
const handleSearch = () => {
    currentPage.value = 1
    loadTagList()
}

const loadHotTags = async () => {
    const { data, code } = await getHotTags(20)
    if (code === 200 && data) {
        hotTags.value = data || []
    }
}

const loadTagList = async () => {
    loading.value = true
    try {
        const params = {
            keyword: searchKeyword.value,
            sortBy: sortBy.value,
            page: currentPage.value,
            pageSize: pageSize.value
        }
        const { data, code } = await getTagList(params)
        if (code === 200 && data) {
            tagList.value = (data as any).list || []
            total.value = (data as any).total || 0
        }
    } catch (error) {
        console.error('加载标签列表失败:', error)
    } finally {
        loading.value = false
    }
}

const goToTag = (tag: any) => {
    // 跳转到技术交流页面，并带上标签筛选条件
    navigateTo(`/community?tagId=${tag.id}`)
}

const handleSizeChange = (size: number) => {
    pageSize.value = size
    loadTagList()
}

const handleCurrentChange = (page: number) => {
    currentPage.value = page
    loadTagList()
}

onMounted(async () => {
    await Promise.all([
        loadHotTags(),
        loadTagList()
    ])
})
</script>

<style scoped>
.tags-page {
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
    display: flex;
    flex-direction: column;
    gap: 24px;
}

/* 搜索区 */
.search-section {
    background: white;
    border-radius: 12px;
    padding: 20px 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.search-box {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
}

.search-input {
    flex: 1;
    padding: 12px 16px;
    border: 1px solid #d9d9d9;
    border-radius: 8px;
    font-size: 15px;
    outline: none;
    transition: border-color 0.2s;
}

.search-input:focus {
    border-color: #667eea;
}

.search-btn {
    padding: 12px 32px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: transform 0.2s;
}

.search-btn:hover {
    transform: translateY(-2px);
}

.sort-options {
    display: flex;
    align-items: center;
    gap: 12px;
}

.sort-label {
    font-size: 14px;
    color: #8c8c8c;
}

.sort-item {
    padding: 6px 14px;
    background: #f5f7fa;
    border-radius: 6px;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
}

.sort-item:hover {
    background: #f0f3ff;
    color: #667eea;
}

.sort-item.active {
    background: #667eea;
    color: white;
    font-weight: 500;
}

/* 热门标签 */
.hot-tags-section {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.section-title {
    font-size: 18px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 20px;
}

.hot-tag-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
}

.hot-tag-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    background: #f9fafb;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid transparent;
}

.hot-tag-item:hover {
    background: #f0f3ff;
    border-color: #667eea;
}

.hot-tag-info {
    flex: 1;
}

.hot-tag-name {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 4px;
}

.hot-tag-desc {
    font-size: 13px;
    color: #8c8c8c;
}

.hot-tag-stats {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.stat-item {
    font-size: 13px;
    color: #666;
}

/* 标签列表 */
.tags-list-section {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.tags-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
}

.tag-card {
    padding: 20px;
    background: #f9fafb;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid transparent;
}

.tag-card:hover {
    background: #f0f3ff;
    border-color: #667eea;
    transform: translateY(-2px);
}

.tag-card-header {
    margin-bottom: 8px;
}

.tag-card-name {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
}

.tag-card-desc {
    font-size: 13px;
    color: #8c8c8c;
    line-height: 1.5;
    margin-bottom: 12px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.tag-card-footer {
    display: flex;
    gap: 12px;
}

.tag-card-stat {
    font-size: 13px;
    color: #666;
}

/* 空状态 */
.empty-state {
    grid-column: 1 / -1;
    text-align: center;
    padding: 60px 20px;
}

.empty-icon {
    font-size: 64px;
    margin-bottom: 16px;
}

.empty-text {
    font-size: 16px;
    color: #8c8c8c;
}

/* 加载状态 */
.loading-state {
    grid-column: 1 / -1;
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
    .hot-tag-list,
    .tags-grid {
        grid-template-columns: 1fr;
    }

    .hot-tag-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
    }

    .search-box {
        flex-direction: column;
    }

    .search-input {
        width: 100%;
    }

    .search-btn {
        width: 100%;
    }
}
</style>
