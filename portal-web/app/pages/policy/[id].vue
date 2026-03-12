<template>
    <div class="policy-detail-page">
        <!-- 加载状态 -->
        <div v-if="loading" class="loading-state">
            <div class="loading-spinner">加载中...</div>
        </div>

        <template v-else-if="policy">
            <!-- 页面标题 -->
            <div class="page-header">
                <div class="page-header-content">
                    <div class="breadcrumb">
                        <span @click="navigateTo('/policy')">政策中心</span>
                        <span class="separator">/</span>
                        <span>政策详情</span>
                    </div>
                    <h1 class="page-title">{{ policy.title }}</h1>
                    <div class="page-meta">
                        <span class="meta-item">📄 {{ policy.docNumber }}</span>
                        <span class="meta-item">🏢 {{ policy.department }}</span>
                        <span class="meta-item">📅 {{ policy.publishDate }}</span>
                        <span class="meta-item">👁 {{ formatNumber(policy.viewCount) }} 次浏览</span>
                    </div>
                </div>
            </div>

            <!-- 主要内容区 -->
            <div class="main-container">
                <!-- 左侧内容区 -->
                <main class="content-area">
                    <!-- 政策正文 -->
                    <div class="content-section">
                        <div class="section-header">
                            <h2 class="section-title">政策正文</h2>
                        </div>
                        <div class="policy-content" v-html="formattedContent"></div>
                    </div>

                    <!-- 图文解读 -->
                    <div v-if="policy.interpretation" class="content-section">
                        <div class="section-header">
                            <h2 class="section-title">📖 图文解读</h2>
                        </div>
                        <div class="interpretation-content" v-html="policy.interpretation.content"></div>
                        <div v-if="policy.interpretation.images" class="interpretation-images">
                            <img
                                v-for="(img, idx) in policy.interpretation.images"
                                :key="idx"
                                :src="img"
                                :alt="'解读图片' + (idx + 1)"
                                class="interpretation-image"
                                @click="viewImage(img)"
                            />
                        </div>
                    </div>

                    <!-- 附件下载 -->
                    <div v-if="policy.attachments && policy.attachments.length > 0" class="content-section">
                        <div class="section-header">
                            <h2 class="section-title">📎 附件下载</h2>
                        </div>
                        <div class="attachment-list">
                            <div
                                v-for="attachment in policy.attachments"
                                :key="attachment.id"
                                class="attachment-item"
                                @click="downloadAttachment(attachment)"
                            >
                                <div class="attachment-icon">📎</div>
                                <div class="attachment-info">
                                    <span class="attachment-name">{{ attachment.name }}</span>
                                    <span class="attachment-size">{{ formatFileSize(attachment.size) }}</span>
                                </div>
                                <div class="attachment-action">下载</div>
                            </div>
                        </div>
                    </div>
                </main>

                <!-- 右侧边栏 -->
                <aside class="right-sidebar">
                    <!-- 政策基本信息 -->
                    <div class="widget">
                        <div class="widget-title">政策信息</div>
                        <div class="info-list">
                            <div class="info-item">
                                <span class="info-label">发文号</span>
                                <span class="info-value">{{ policy.docNumber }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">发布部门</span>
                                <span class="info-value">{{ policy.department }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">政策类别</span>
                                <span class="info-value">{{ policy.categoryName }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">适用地区</span>
                                <span class="info-value">{{ policy.region }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">发布日期</span>
                                <span class="info-value">{{ policy.publishDate }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">浏览次数</span>
                                <span class="info-value">{{ formatNumber(policy.viewCount) }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">下载次数</span>
                                <span class="info-value">{{ formatNumber(policy.downloadCount) }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- 操作按钮 -->
                    <div class="widget">
                        <div class="widget-title">操作</div>
                        <div class="action-buttons">
                            <button class="action-btn" @click="toggleFavorite">
                                {{ policy.isFavorited ? '❤️ 已收藏' : '🤍 收藏' }}
                            </button>
                            <button class="action-btn" @click="sharePolicy">
                                🔗 分享
                            </button>
                            <button class="action-btn" @click="printPolicy">
                                🖨️ 打印
                            </button>
                        </div>
                    </div>

                    <!-- 相关政策 -->
                    <div class="widget">
                        <div class="widget-title">相关政策</div>
                        <div class="related-list">
                            <div
                                v-for="related in relatedPolicies"
                                :key="related.id"
                                class="related-item"
                                @click="navigateTo(`/policy/${related.id}`)"
                            >
                                <span class="related-title">{{ related.title }}</span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </template>

        <!-- 404 状态 -->
        <div v-else-if="notFound" class="not-found">
            <div class="not-found-content">
                <div class="not-found-icon">📄</div>
                <h2 class="not-found-title">政策不存在</h2>
                <p class="not-found-desc">该政策不存在或已被删除</p>
                <button class="back-btn" @click="navigateTo('/policy')">返回政策列表</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePolicy } from '~/composables/usePolicy'
import { useUser } from '~/composables/useUser'

const route = useRoute()
const policyId = route.params.id as string

const { getPolicyDetail, getPolicyHeadlines } = usePolicy()
const { addFavorite, cancelFavorite } = useUser()

// 状态
const policy = ref<any>(null)
const relatedPolicies = ref<any[]>([])
const loading = ref(true)
const notFound = ref(false)

// 方法
const loadPolicyDetail = async () => {
    loading.value = true
    try {
        const { data, code } = await getPolicyDetail(policyId)
        if (code === 200 && data) {
            policy.value = data
        } else if (code === 404) {
            notFound.value = true
        }
    } catch (error) {
        console.error('加载政策详情失败:', error)
        notFound.value = true
    } finally {
        loading.value = false
    }
}

const loadRelatedPolicies = async () => {
    const { data, code } = await getPolicyHeadlines(5)
    if (code === 200 && data) {
        relatedPolicies.value = (data as any[]).filter(p => p.id !== policyId)
    }
}

const toggleFavorite = async () => {
    if (!policy.value) return

    try {
        if (policy.value.isFavorited) {
            await cancelFavorite({ type: 'policy', resourceId: policy.value.id })
            policy.value.isFavorited = false
            ElMessage.success('已取消收藏')
        } else {
            await addFavorite({ type: 'policy', resourceId: policy.value.id })
            policy.value.isFavorited = true
            ElMessage.success('收藏成功')
        }
    } catch (error) {
        console.error('收藏操作失败:', error)
        ElMessage.error('操作失败，请重试')
    }
}

const sharePolicy = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url).then(() => {
        ElMessage.success('链接已复制到剪贴板')
    }).catch(() => {
        ElMessage.info(`分享链接：${url}`)
    })
}

const printPolicy = () => {
    window.print()
}

const downloadAttachment = (attachment: any) => {
    const link = document.createElement('a')
    link.href = attachment.url
    link.download = attachment.name
    link.click()
    ElMessage.success('下载已开始')
}

const viewImage = (imgUrl: string) => {
    // 可以打开图片预览
    window.open(imgUrl, '_blank')
}

const formattedContent = computed(() => {
    if (!policy.value?.content) return ''
    // 将 markdown 转换为 HTML（简单处理）
    return policy.value.content
        .replace(/##\s+(.+)/g, '<h2>$1</h2>')
        .replace(/###\s+(.+)/g, '<h3>$1</h3>')
        .replace(/\*\*(.+)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br/>')
})

const formatNumber = (num: number) => {
    return num >= 1000 ? `${(num / 1000).toFixed(1)}k` : num.toString()
}

const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
}

onMounted(() => {
    loadPolicyDetail()
    loadRelatedPolicies()
})
</script>

<style scoped>
.policy-detail-page {
    min-height: 100vh;
    background: #f5f7fa;
    padding-bottom: 40px;
}

/* 加载状态 */
.loading-state {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 50vh;
}

.loading-spinner {
    color: #667eea;
    font-size: 16px;
}

/* 页面标题 */
.page-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 32px 24px;
    margin-bottom: 24px;
}

.page-header-content {
    max-width: 1200px;
    margin: 0 auto;
}

.breadcrumb {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 16px;
}

.breadcrumb span {
    cursor: pointer;
    transition: color 0.2s;
}

.breadcrumb span:hover {
    color: white;
}

.breadcrumb .separator {
    cursor: default;
}

.page-title {
    font-size: 28px;
    font-weight: 700;
    color: white;
    margin-bottom: 16px;
    line-height: 1.4;
}

.page-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
}

.meta-item {
    display: flex;
    align-items: center;
    gap: 4px;
}

/* 主容器 */
.main-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 24px;
}

/* 内容区域 */
.content-area {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.content-section {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.section-header {
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px solid #f0f0f0;
}

.section-title {
    font-size: 20px;
    font-weight: 700;
    color: #1a1a1a;
}

.policy-content {
    font-size: 15px;
    line-height: 1.8;
    color: #333;
}

.policy-content h2 {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a1a;
    margin: 24px 0 16px;
}

.policy-content h3 {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin: 20px 0 12px;
}

.policy-content strong {
    font-weight: 600;
    color: #1a1a1a;
}

/* 图文解读 */
.interpretation-content {
    font-size: 15px;
    line-height: 1.8;
    color: #333;
    margin-bottom: 20px;
}

.interpretation-images {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.interpretation-image {
    max-width: 100%;
    border-radius: 8px;
    cursor: pointer;
    transition: transform 0.2s;
}

.interpretation-image:hover {
    transform: scale(1.02);
}

/* 附件列表 */
.attachment-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.attachment-item {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px;
    background: #f5f7fa;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
}

.attachment-item:hover {
    background: #e8f0ff;
}

.attachment-icon {
    font-size: 24px;
}

.attachment-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.attachment-name {
    font-size: 15px;
    color: #1a1a1a;
    font-weight: 500;
}

.attachment-size {
    font-size: 13px;
    color: #8c8c8c;
}

.attachment-action {
    color: #667eea;
    font-size: 14px;
    font-weight: 500;
}

/* 右侧边栏 */
.right-sidebar {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.widget {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.widget-title {
    font-size: 16px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 16px;
}

.info-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.info-item {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid #f0f0f0;
}

.info-item:last-child {
    border-bottom: none;
}

.info-label {
    font-size: 14px;
    color: #8c8c8c;
}

.info-value {
    font-size: 14px;
    color: #1a1a1a;
    font-weight: 500;
}

.action-buttons {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.action-btn {
    width: 100%;
    padding: 12px;
    background: #f0f3ff;
    border: 1px solid #667eea;
    border-radius: 6px;
    color: #667eea;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.action-btn:hover {
    background: #667eea;
    color: white;
}

.related-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.related-item {
    padding: 12px;
    background: #f5f7fa;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s;
}

.related-item:hover {
    background: #e8f0ff;
}

.related-title {
    font-size: 14px;
    color: #1a1a1a;
    line-height: 1.5;
}

/* 404 状态 */
.not-found {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 50vh;
}

.not-found-content {
    text-align: center;
    padding: 40px;
}

.not-found-icon {
    font-size: 80px;
    margin-bottom: 24px;
}

.not-found-title {
    font-size: 24px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 12px;
}

.not-found-desc {
    font-size: 16px;
    color: #8c8c8c;
    margin-bottom: 24px;
}

.back-btn {
    padding: 12px 32px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: transform 0.2s;
}

.back-btn:hover {
    transform: translateY(-2px);
}

/* 响应式 */
@media (max-width: 1024px) {
    .main-container {
        grid-template-columns: 1fr;
    }

    .right-sidebar {
        order: -1;
    }
}

@media (max-width: 768px) {
    .page-title {
        font-size: 20px;
    }

    .page-meta {
        flex-direction: column;
        gap: 8px;
    }
}

/* 打印样式 */
@media print {
    .page-header, .right-sidebar {
        display: none;
    }

    .main-container {
        display: block;
    }

    .content-section {
        box-shadow: none;
        border: 1px solid #ddd;
    }
}
</style>
