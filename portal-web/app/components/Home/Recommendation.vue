<template>
    <div class="recommendation">
        <div class="section-header">
            <div class="header-left">
                <h2 class="section-title">为你推荐</h2>
                <span class="section-subtitle">基于你的兴趣定制</span>
            </div>
            <button class="refresh-btn" @click="refreshRecommendations">
                <span class="refresh-icon">🔄</span>
                换一批
            </button>
        </div>

        <div class="recommendation-grid">
            <!-- 知识文档推荐 -->
            <div
                v-for="item in knowledgeList"
                :key="item.id"
                class="recommendation-card"
                @click="goToResource('knowledge', item.id)"
            >
                <div class="rec-icon">📚</div>
                <div class="rec-content">
                    <h3 class="rec-title">{{ item.title }}</h3>
                    <div class="rec-type">知识文档</div>
                    <div class="rec-reason">{{ item.reason }}</div>
                </div>
            </div>

            <!-- 技术文章推荐 -->
            <div
                v-for="item in postList"
                :key="item.id"
                class="recommendation-card"
                @click="goToResource('post', item.id)"
            >
                <div class="rec-icon">📝</div>
                <div class="rec-content">
                    <h3 class="rec-title">{{ item.title }}</h3>
                    <div class="rec-type">技术文章</div>
                    <div class="rec-reason">{{ item.reason }}</div>
                </div>
            </div>
        </div>

        <div v-if="loading" class="loading-state">
            <div class="loading-spinner">加载中...</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSearch } from '~/composables/useSearch'

interface KnowledgeItem {
    id: string
    title: string
    reason: string
}

interface PostItem {
    id: string
    title: string
    reason: string
}

const { getRecommendations } = useSearch()

const knowledgeList = ref<KnowledgeItem[]>([])
const postList = ref<PostItem[]>([])
const loading = ref(false)

const loadRecommendations = async () => {
    loading.value = true
    try {
        const { data, code } = await getRecommendations()
        if (code === 200 && data) {
            const resp = data as any
            knowledgeList.value = resp.knowledge || []
            postList.value = resp.posts || []
        }
    } catch (error) {
        console.error('加载推荐内容失败:', error)
    } finally {
        loading.value = false
    }
}

const refreshRecommendations = async () => {
    loading.value = true
    try {
        const { data, code } = await getRecommendations()
        if (code === 200 && data) {
            const resp = data as any
            knowledgeList.value = resp.knowledge || []
            postList.value = resp.posts || []
            ElMessage.success('已刷新推荐内容')
        }
    } catch (error) {
        console.error('刷新推荐失败:', error)
    } finally {
        loading.value = false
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

onMounted(() => {
    loadRecommendations()
})
</script>

<style scoped>
.recommendation {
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

.refresh-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    background: #f0f3ff;
    color: #667eea;
    border: 1px solid #667eea;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.refresh-btn:hover {
    background: #667eea;
    color: white;
}

.refresh-icon {
    font-size: 16px;
}

.recommendation-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
}

.recommendation-card {
    display: flex;
    gap: 12px;
    padding: 16px;
    background: #f9fafb;
    border-radius: 10px;
    border: 1px solid #f0f0f0;
    cursor: pointer;
    transition: all 0.2s;
}

.recommendation-card:hover {
    border-color: #667eea;
    background: #f0f3ff;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

.rec-icon {
    font-size: 32px;
    flex-shrink: 0;
}

.rec-content {
    flex: 1;
    min-width: 0;
}

.rec-title {
    font-size: 15px;
    font-weight: 500;
    color: #1a1a1a;
    margin-bottom: 8px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.rec-type {
    font-size: 12px;
    color: #667eea;
    background: #f0f3ff;
    padding: 2px 8px;
    border-radius: 4px;
    display: inline-block;
    margin-bottom: 8px;
    font-weight: 500;
}

.rec-reason {
    font-size: 12px;
    color: #8c8c8c;
    background: rgba(140, 140, 140, 0.1);
    padding: 4px 8px;
    border-radius: 4px;
    display: inline-block;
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
