<template>
    <div class="knowledge-detail-page">
        <!-- 加载状态 -->
        <div v-if="loading" class="loading-state">
            <div class="loading-spinner">加载中...</div>
        </div>

        <!-- 无权限状态 -->
        <div v-else-if="!knowledge?.hasPermission" class="no-permission">
            <div class="no-permission-content">
                <div class="no-permission-icon">🔒</div>
                <h2 class="no-permission-title">权限不足</h2>
                <p class="no-permission-desc">您需要 <span class="permission-highlight">{{ knowledge?.permissionLevelName }}</span> 或更高权限才能查看此文档</p>
                <button class="back-btn" @click="navigateTo('/knowledge')">返回知识列表</button>
            </div>
        </div>

        <template v-else-if="knowledge">
            <!-- 页面标题 -->
            <div class="page-header">
                <div class="page-header-content">
                    <div class="breadcrumb">
                        <span @click="navigateTo('/knowledge')">知识中心</span>
                        <span class="separator">/</span>
                        <span>文档详情</span>
                    </div>
                    <h1 class="page-title">{{ knowledge.title }}</h1>
                    <div class="page-meta">
                        <span class="meta-item">📋 {{ knowledge.docTypeName }}</span>
                        <span class="meta-item">🔖 {{ knowledge.version }}</span>
                        <span class="meta-item">✍️ {{ knowledge.author.nickname }}</span>
                        <span class="meta-item">📅 {{ formatDate(knowledge.updatedAt) }}</span>
                        <span class="meta-item">👁 {{ formatNumber(knowledge.viewCount) }} 次浏览</span>
                    </div>
                </div>
            </div>

            <!-- 主要内容区 -->
            <div class="main-container">
                <!-- 左侧内容区 -->
                <main class="content-area">
                    <!-- 文档正文 -->
                    <div class="content-section">
                        <div class="section-header">
                            <h2 class="section-title">📄 文档内容</h2>
                        </div>
                        <div class="document-content" v-html="formattedContent"></div>
                    </div>

                    <!-- 技术栈标签 -->
                    <div v-if="knowledge.techStackIds && knowledge.techStackIds.length > 0" class="content-section">
                        <div class="section-header">
                            <h2 class="section-title">🏷️ 技术栈</h2>
                        </div>
                        <div class="tech-stack-list">
                            <span
                                v-for="techId in knowledge.techStackIds"
                                :key="techId"
                                class="tech-tag"
                            >
                                {{ getTechName(techId) }}
                            </span>
                        </div>
                    </div>

                    <!-- 附件下载 -->
                    <div v-if="knowledge.attachments && knowledge.attachments.length > 0" class="content-section">
                        <div class="section-header">
                            <h2 class="section-title">📎 附件下载</h2>
                        </div>
                        <div class="attachment-list">
                            <div
                                v-for="attachment in knowledge.attachments"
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

                    <!-- 版本历史 -->
                    <div class="content-section">
                        <div class="section-header">
                            <h2 class="section-title">📜 版本历史</h2>
                        </div>
                        <div class="version-history">
                            <div
                                v-for="version in versions"
                                :key="version.versionId"
                                class="version-item"
                                :class="{ current: version.versionId === currentVersionId }"
                            >
                                <div class="version-header">
                                    <span class="version-number">{{ version.version }}</span>
                                    <span v-if="version.versionId === currentVersionId" class="current-tag">当前版本</span>
                                </div>
                                <div class="version-info">
                                    <span class="version-author">{{ version.author.nickname }}</span>
                                    <span class="version-date">{{ formatDate(version.createdAt) }}</span>
                                </div>
                                <div v-if="version.changeSummary" class="version-summary">
                                    {{ version.changeSummary }}
                                </div>
                            </div>
                        </div>
                        <!-- 版本对比 -->
                        <div v-if="versions.length >= 2" class="version-compare">
                            <el-select v-model="compareOldVersion" placeholder="选择旧版本" size="small">
                                <el-option
                                    v-for="v in versions.slice(0, -1)"
                                    :key="v.versionId"
                                    :label="v.version"
                                    :value="v.versionId"
                                />
                            </el-select>
                            <span class="compare-separator">对比</span>
                            <el-select v-model="compareNewVersion" placeholder="选择新版本" size="small">
                                <el-option
                                    v-for="v in versions"
                                    :key="v.versionId"
                                    :label="v.version"
                                    :value="v.versionId"
                                />
                            </el-select>
                            <button class="compare-btn" @click="compareVersions">对比</button>
                        </div>
                    </div>
                </main>

                <!-- 右侧边栏 -->
                <aside class="right-sidebar">
                    <!-- 文档基本信息 -->
                    <div class="widget">
                        <div class="widget-title">文档信息</div>
                        <div class="info-list">
                            <div class="info-item">
                                <span class="info-label">文档类型</span>
                                <span class="info-value">{{ knowledge.docTypeName }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">版本号</span>
                                <span class="info-value">{{ knowledge.version }}</span>
                            </div>
                            <div v-if="knowledge.projectStageName" class="info-item">
                                <span class="info-label">项目阶段</span>
                                <span class="info-value">{{ knowledge.projectStageName }}</span>
                            </div>
                            <div v-if="knowledge.productModuleName" class="info-item">
                                <span class="info-label">产品模块</span>
                                <span class="info-value">{{ knowledge.productModuleName }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">权限级别</span>
                                <span class="info-value permission-badge" :class="knowledge.permissionLevel">
                                    {{ getPermissionLevelName(knowledge.permissionLevel) }}
                                </span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">状态</span>
                                <span class="info-value status-badge" :class="knowledge.status">
                                    {{ getStatusName(knowledge.status) }}
                                </span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">最后更新</span>
                                <span class="info-value">{{ formatDate(knowledge.updatedAt) }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">浏览次数</span>
                                <span class="info-value">{{ formatNumber(knowledge.viewCount) }}</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">下载次数</span>
                                <span class="info-value">{{ formatNumber(knowledge.downloadCount) }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- 操作按钮 -->
                    <div class="widget">
                        <div class="widget-title">操作</div>
                        <div class="action-buttons">
                            <button class="action-btn" @click="toggleFavorite">
                                {{ knowledge.isFavorited ? '❤️ 已收藏' : '🤍 收藏' }}
                            </button>
                            <button class="action-btn" @click="shareDocument">
                                🔗 分享
                            </button>
                            <button class="action-btn" @click="printDocument">
                                🖨️ 打印
                            </button>
                        </div>
                    </div>

                    <!-- 作者信息 -->
                    <div class="widget">
                        <div class="widget-title">文档作者</div>
                        <div class="author-info">
                            <div class="author-avatar">{{ knowledge.author.nickname.charAt(0) }}</div>
                            <div class="author-detail">
                                <span class="author-name">{{ knowledge.author.nickname }}</span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            <!-- 版本对比弹窗 -->
            <el-dialog
                v-model="compareDialogVisible"
                title="版本对比"
                width="80%"
                :close-on-click-modal="false"
            >
                <div v-if="compareLoading" class="compare-loading">
                    <div class="loading-spinner">加载中...</div>
                </div>
                <div v-else-if="compareResult" class="compare-result">
                    <div class="compare-content">
                        <div class="compare-panel">
                            <h4>旧版本 ({{ compareResult.oldVersion.version }})</h4>
                            <pre class="version-content">{{ compareResult.oldVersion.content }}</pre>
                        </div>
                        <div class="compare-divider">→</div>
                        <div class="compare-panel">
                            <h4>新版本 ({{ compareResult.newVersion.version }})</h4>
                            <pre class="version-content">{{ compareResult.newVersion.content }}</pre>
                        </div>
                    </div>
                    <div v-if="compareResult.diffs && compareResult.diffs.length > 0" class="diffs-list">
                        <h4>变更详情</h4>
                        <div
                            v-for="(diff, idx) in compareResult.diffs"
                            :key="idx"
                            class="diff-item"
                            :class="diff.type"
                        >
                            <span class="diff-type">{{ getDiffTypeName(diff.type) }}</span>
                            <span class="diff-section">{{ diff.section }}</span>
                        </div>
                    </div>
                </div>
                <template #footer>
                    <button class="close-btn" @click="compareDialogVisible = false">关闭</button>
                </template>
            </el-dialog>
        </template>

        <!-- 404 状态 -->
        <div v-else-if="notFound" class="not-found">
            <div class="not-found-content">
                <div class="not-found-icon">📄</div>
                <h2 class="not-found-title">文档不存在</h2>
                <p class="not-found-desc">该文档不存在或已被删除</p>
                <button class="back-btn" @click="navigateTo('/knowledge')">返回知识列表</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useKnowledge } from '~/composables/useKnowledge'
import { useUser } from '~/composables/useUser'

const route = useRoute()
const knowledgeId = route.params.id as string

const { getKnowledgeDetail, getKnowledgeVersions, compareKnowledgeVersions } = useKnowledge()
const { addFavorite, cancelFavorite } = useUser()

// 状态
const knowledge = ref<any>(null)
const versions = ref<any[]>([])
const loading = ref(true)
const notFound = ref(false)

// 版本对比
const compareOldVersion = ref('')
const compareNewVersion = ref('')
const compareDialogVisible = ref(false)
const compareLoading = ref(false)
const compareResult = ref<any>(null)
const currentVersionId = ref('')

// 方法
const loadKnowledgeDetail = async () => {
    loading.value = true
    try {
        const { data, code } = await getKnowledgeDetail(knowledgeId)
        if (code === 200 && data) {
            knowledge.value = data
            currentVersionId.value = data.id
        } else if (code === 404) {
            notFound.value = true
        }
    } catch (error) {
        console.error('加载知识详情失败:', error)
        notFound.value = true
    } finally {
        loading.value = false
    }
}

const loadVersions = async () => {
    const { data, code } = await getKnowledgeVersions(knowledgeId)
    if (code === 200 && data) {
        versions.value = data || []
        if (versions.value.length > 0) {
            compareOldVersion.value = versions.value[versions.value.length - 1]?.versionId
            compareNewVersion.value = versions.value[0]?.versionId
        }
    }
}

const toggleFavorite = async () => {
    if (!knowledge.value) return

    try {
        if (knowledge.value.isFavorited) {
            await cancelFavorite({ type: 'knowledge', resourceId: knowledge.value.id })
            knowledge.value.isFavorited = false
            ElMessage.success('已取消收藏')
        } else {
            await addFavorite({ type: 'knowledge', resourceId: knowledge.value.id })
            knowledge.value.isFavorited = true
            ElMessage.success('收藏成功')
        }
    } catch (error) {
        console.error('收藏操作失败:', error)
        ElMessage.error('操作失败，请重试')
    }
}

const shareDocument = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url).then(() => {
        ElMessage.success('链接已复制到剪贴板')
    }).catch(() => {
        ElMessage.info(`分享链接：${url}`)
    })
}

const printDocument = () => {
    window.print()
}

const downloadAttachment = (attachment: any) => {
    const link = document.createElement('a')
    link.href = attachment.url
    link.download = attachment.name
    link.click()
    ElMessage.success('下载已开始')
}

const formattedContent = computed(() => {
    if (!knowledge.value?.content) return ''
    // 将 markdown 转换为 HTML（简单处理）
    return knowledge.value.content
        .replace(/# (.+)/g, '<h1>$1</h1>')
        .replace(/## (.+)/g, '<h2>$1</h2>')
        .replace(/### (.+)/g, '<h3>$1</h3>')
        .replace(/#### (.+)/g, '<h4>$1</h4>')
        .replace(/\*\*(.+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+)\*/g, '<em>$1</em>')
        .replace(/`(.+)`/g, '<code>$1</code>')
        .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="code-block"><code>$2</code></pre>')
        .replace(/\n/g, '<br/>')
})

const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN')
}

const formatNumber = (num: number) => {
    return num >= 1000 ? `${(num / 1000).toFixed(1)}k` : num.toString()
}

const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
}

const getTechName = (techId: string) => {
    // 简单实现，实际应该从分类数据中获取
    const techMap: Record<string, string> = {
        ts001: 'Vue',
        ts002: 'React',
        ts003: 'Spring Boot',
        ts004: 'Node.js'
    }
    return techMap[techId] || techId
}

const getPermissionLevelName = (level: string) => {
    const levelMap: Record<string, string> = {
        developer: '开发者',
        engineer: '工程师',
        admin: '管理员'
    }
    return levelMap[level] || level
}

const getStatusName = (status: string) => {
    const statusMap: Record<string, string> = {
        draft: '草稿',
        pending_review: '待审核',
        published: '已发布',
        archived: '已归档'
    }
    return statusMap[status] || status
}

const getDiffTypeName = (type: string) => {
    const typeMap: Record<string, string> = {
        modified: '修改',
        added: '新增',
        deleted: '删除'
    }
    return typeMap[type] || type
}

const compareVersions = async () => {
    if (!compareOldVersion.value || !compareNewVersion.value) {
        ElMessage.warning('请选择要对比的版本')
        return
    }

    compareLoading.value = true
    try {
        const { data, code } = await compareKnowledgeVersions(
            knowledgeId,
            compareOldVersion.value,
            compareNewVersion.value
        )
        if (code === 200 && data) {
            compareResult.value = data
            compareDialogVisible.value = true
        }
    } catch (error) {
        console.error('版本对比失败:', error)
        ElMessage.error('版本对比失败')
    } finally {
        compareLoading.value = false
    }
}

onMounted(() => {
    loadKnowledgeDetail()
    loadVersions()
})
</script>

<style scoped>
.knowledge-detail-page {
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

/* 无权限状态 */
.no-permission {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 50vh;
}

.no-permission-content {
    text-align: center;
    padding: 40px;
}

.no-permission-icon {
    font-size: 80px;
    margin-bottom: 24px;
}

.no-permission-title {
    font-size: 24px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 12px;
}

.no-permission-desc {
    font-size: 16px;
    color: #8c8c8c;
    margin-bottom: 24px;
}

.permission-highlight {
    color: #667eea;
    font-weight: 600;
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

/* 文档正文 */
.document-content {
    font-size: 15px;
    line-height: 1.8;
    color: #333;
}

.document-content h1 {
    font-size: 24px;
    font-weight: 700;
    color: #1a1a1a;
    margin: 32px 0 20px;
}

.document-content h2 {
    font-size: 20px;
    font-weight: 600;
    color: #1a1a1a;
    margin: 28px 0 16px;
}

.document-content h3 {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin: 24px 0 12px;
}

.document-content h4 {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin: 20px 0 10px;
}

.document-content strong {
    font-weight: 600;
    color: #1a1a1a;
}

.document-content em {
    font-style: italic;
    color: #666;
}

.document-content code {
    background: #f5f5f5;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: 'Consolas', 'Monaco', monospace;
    font-size: 14px;
    color: #e83e8c;
}

.document-content pre {
    background: #282c34;
    padding: 16px;
    border-radius: 8px;
    overflow-x: auto;
    margin: 16px 0;
}

.document-content pre code {
    background: transparent;
    color: #abb2bf;
    padding: 0;
}

/* 技术栈标签 */
.tech-stack-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.tech-tag {
    background: #e8f0ff;
    color: #667eea;
    padding: 6px 14px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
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

/* 版本历史 */
.version-history {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.version-item {
    padding: 16px;
    background: #f9fafb;
    border-radius: 8px;
    border-left: 3px solid #d9d9d9;
}

.version-item.current {
    background: #e8f0ff;
    border-left-color: #667eea;
}

.version-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
}

.version-number {
    font-size: 15px;
    font-weight: 600;
    color: #1a1a1a;
}

.current-tag {
    background: #667eea;
    color: white;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.version-info {
    display: flex;
    gap: 16px;
    font-size: 13px;
    color: #8c8c8c;
    margin-bottom: 8px;
}

.version-summary {
    font-size: 14px;
    color: #666;
    background: white;
    padding: 8px 12px;
    border-radius: 4px;
}

.version-compare {
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid #f0f0f0;
    display: flex;
    align-items: center;
    gap: 12px;
}

.compare-separator {
    color: #8c8c8c;
    font-size: 14px;
}

.compare-btn {
    padding: 8px 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: transform 0.2s;
}

.compare-btn:hover {
    transform: translateY(-2px);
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

.status-badge {
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.status-badge.draft {
    background: #f5f5f5;
    color: #8c8c8c;
}

.status-badge.pending_review {
    background: #fff7e6;
    color: #fa8c16;
}

.status-badge.published {
    background: #f6ffed;
    color: #52c41a;
}

.status-badge.archived {
    background: #fff1f0;
    color: #f5222d;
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

.author-info {
    display: flex;
    align-items: center;
    gap: 12px;
}

.author-avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 600;
}

.author-name {
    font-size: 15px;
    color: #1a1a1a;
    font-weight: 600;
}

/* 版本对比弹窗 */
.compare-loading {
    display: flex;
    justify-content: center;
    padding: 40px;
}

.compare-result {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.compare-content {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 16px;
    align-items: center;
}

.compare-panel h4 {
    font-size: 14px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 12px;
}

.version-content {
    background: #f5f7fa;
    padding: 16px;
    border-radius: 8px;
    font-family: 'Consolas', 'Monaco', monospace;
    font-size: 13px;
    line-height: 1.6;
    white-space: pre-wrap;
    word-break: break-all;
    max-height: 400px;
    overflow-y: auto;
}

.compare-divider {
    font-size: 24px;
    color: #667eea;
    font-weight: 700;
}

.diffs-list h4 {
    font-size: 14px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 12px;
}

.diff-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #f5f7fa;
    border-radius: 6px;
    margin-bottom: 8px;
}

.diff-item.modified {
    border-left: 3px solid #fa8c16;
}

.diff-item.added {
    border-left: 3px solid #52c41a;
}

.diff-item.deleted {
    border-left: 3px solid #f5222d;
}

.diff-type {
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.diff-item.modified .diff-type {
    background: #fff7e6;
    color: #fa8c16;
}

.diff-item.added .diff-type {
    background: #f6ffed;
    color: #52c41a;
}

.diff-item.deleted .diff-type {
    background: #fff1f0;
    color: #f5222d;
}

.diff-section {
    font-size: 14px;
    color: #1a1a1a;
}

.close-btn {
    padding: 10px 32px;
    background: #f0f3ff;
    color: #667eea;
    border: 1px solid #667eea;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.close-btn:hover {
    background: #667eea;
    color: white;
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

    .compare-content {
        grid-template-columns: 1fr;
    }

    .compare-divider {
        display: none;
    }
}

/* 打印样式 */
@media print {
    .page-header, .right-sidebar, .version-compare {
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
