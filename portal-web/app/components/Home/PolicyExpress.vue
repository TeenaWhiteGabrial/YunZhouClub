<template>
    <div class="policy-express">
        <div class="section-header">
            <div class="header-left">
                <h2 class="section-title">政策速递</h2>
                <span class="section-subtitle">最新发布的政策文件</span>
            </div>
            <NuxtLink to="/policy" class="view-all">
                查看更多
                <span class="arrow">→</span>
            </NuxtLink>
        </div>

        <div class="policy-grid">
            <div
                v-for="policy in policyList"
                :key="policy.id"
                class="policy-card"
                @click="goToDetail(policy.id)"
            >
                <div class="policy-cover">
                    <img :src="policy.coverImage" :alt="policy.title" class="policy-cover-img" />
                    <div class="policy-overlay">
                        <span class="policy-category">{{ policy.categoryName || '政策' }}</span>
                    </div>
                </div>
                <div class="policy-content">
                    <h3 class="policy-title">{{ policy.title }}</h3>
                    <div class="policy-meta">
                        <span class="policy-doc-number">{{ policy.docNumber }}</span>
                        <span class="policy-date">{{ formatDate(policy.publishDate) }}</span>
                    </div>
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
import { usePolicy } from '~/composables/usePolicy'

const { getPolicyHeadlines } = usePolicy()

const policyList = ref<any[]>([])
const loading = ref(false)

const loadPolicyHeadlines = async () => {
    loading.value = true
    try {
        const { data, code } = await getPolicyHeadlines(8)
        if (code === 200 && data) {
            policyList.value = data
        }
    } catch (error) {
        console.error('加载政策速递失败:', error)
    } finally {
        loading.value = false
    }
}

const goToDetail = (id: string) => {
    navigateTo(`/policy/${id}`)
}

const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN')
}

onMounted(() => {
    loadPolicyHeadlines()
})
</script>

<style scoped>
.policy-express {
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

.view-all:hover .arrow {
    transform: translateX(4px);
}

.arrow {
    font-size: 18px;
    transition: transform 0.2s;
}

/* Grid 布局 */
.policy-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.policy-card {
    background: white;
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s;
    border: 1px solid #f0f0f0;
}

.policy-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(102, 126, 234, 0.2);
    border-color: #667eea;
}

.policy-cover {
    position: relative;
    width: 100%;
    padding-top: 56.25%; /* 16:9 比例 */
    overflow: hidden;
}

.policy-cover-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
}

.policy-card:hover .policy-cover-img {
    transform: scale(1.1);
}

.policy-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.6) 100%);
    display: flex;
    align-items: flex-end;
    padding: 12px;
}

.policy-category {
    background: rgba(102, 126, 234, 0.9);
    color: white;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.policy-content {
    padding: 16px;
}

.policy-title {
    font-size: 14px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 10px;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    height: 42px;
}

.policy-meta {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12px;
    color: #8c8c8c;
}

.policy-doc-number {
    color: #667eea;
    font-weight: 500;
}

.policy-date {
    color: #bfbfbf;
}

.loading-state {
    text-align: center;
    padding: 40px 20px;
}

.loading-spinner {
    color: #667eea;
    font-size: 14px;
}

/* 响应式 */
@media (max-width: 1200px) {
    .policy-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media (max-width: 768px) {
    .policy-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .section-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
    }

    .view-all {
        align-self: flex-end;
    }
}
</style>
