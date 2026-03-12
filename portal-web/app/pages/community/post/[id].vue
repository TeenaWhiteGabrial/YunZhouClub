<template>
    <div class="post-detail-page">
        <!-- 加载状态 -->
        <div v-if="loading" class="loading-state">
            <div class="loading-spinner">加载中...</div>
        </div>

        <template v-else-if="post">
            <!-- 页面标题 -->
            <div class="page-header">
                <div class="page-header-content">
                    <div class="breadcrumb">
                        <span @click="navigateTo('/community')">技术交流</span>
                        <span class="separator">/</span>
                        <span @click="navigateTo('/community')">实践分享</span>
                        <span class="separator">/</span>
                        <span>文章详情</span>
                    </div>
                    <h1 class="page-title">{{ post.title }}</h1>
                    <div class="page-meta">
                        <div class="author-info">
                            <span class="author-avatar">{{ post.author.nickname.charAt(0) }}</span>
                            <div class="author-detail">
                                <span class="author-name">{{ post.author.nickname }}</span>
                                <span v-if="post.author.bio" class="author-bio">{{ post.author.bio }}</span>
                            </div>
                        </div>
                        <span class="meta-item">📅 {{ formatDate(post.publishedAt) }}</span>
                        <span class="meta-item">👁 {{ formatNumber(post.viewCount) }} 浏览</span>
                        <span class="meta-item">❤️ {{ formatNumber(post.likeCount) }} 点赞</span>
                    </div>
                </div>
            </div>

            <!-- 主要内容区 -->
            <div class="main-container">
                <!-- 左侧内容区 -->
                <main class="content-area">
                    <!-- 文章标签 -->
                    <div class="tags-section">
                        <span
                            v-for="tag in post.tags"
                            :key="tag.id"
                            class="tag"
                        >
                            # {{ tag.name }}
                        </span>
                    </div>

                    <!-- 文章正文 -->
                    <div class="content-section">
                        <div class="section-header">
                            <h2 class="section-title">📄 文章正文</h2>
                        </div>
                        <div class="article-content" v-html="formattedContent"></div>
                    </div>

                    <!-- 互动功能区 -->
                    <div class="interaction-section">
                        <div class="interaction-actions">
                            <button class="action-btn like-btn" :class="{ liked: post.isLiked }" @click="toggleLike">
                                {{ post.isLiked ? '❤️' : '🤍' }} {{ post.likeCount }}
                            </button>
                            <button class="action-btn" @click="toggleFavorite">
                                {{ post.isFavorited ? '❤️ 已收藏' : '🤍 收藏' }}
                            </button>
                            <button class="action-btn" @click="sharePost">
                                🔗 分享
                            </button>
                        </div>
                    </div>

                    <!-- 评论区 -->
                    <div v-if="post.allowComment" class="comment-section">
                        <div class="section-header">
                            <h2 class="section-title">💬 评论区</h2>
                        </div>
                        <div class="comment-list">
                            <div v-if="comments.length === 0" class="no-comment">
                                暂无评论，快来抢沙发吧~
                            </div>
                            <div
                                v-for="comment in comments"
                                :key="comment.id"
                                class="comment-item"
                            >
                                <div class="comment-avatar">{{ comment.author.nickname.charAt(0) }}</div>
                                <div class="comment-content">
                                    <div class="comment-header">
                                        <span class="comment-author">{{ comment.author.nickname }}</span>
                                        <span class="comment-date">{{ formatDate(comment.createdAt) }}</span>
                                    </div>
                                    <p class="comment-text">{{ comment.content }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                <!-- 右侧边栏 -->
                <aside class="right-sidebar">
                    <!-- 作者信息 -->
                    <div class="widget">
                        <div class="widget-title">关于作者</div>
                        <div class="author-card">
                            <div class="author-card-avatar">{{ post.author.nickname.charAt(0) }}</div>
                            <div class="author-card-name">{{ post.author.nickname }}</div>
                            <div v-if="post.author.bio" class="author-card-bio">{{ post.author.bio }}</div>
                        </div>
                    </div>

                    <!-- 相关文章 -->
                    <div class="widget">
                        <div class="widget-title">相关文章</div>
                        <div class="related-list">
                            <div
                                v-for="related in relatedPosts"
                                :key="related.id"
                                class="related-item"
                                @click="navigateTo(`/community/post/${related.id}`)"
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
                <div class="not-found-icon">📝</div>
                <h2 class="not-found-title">文章不存在</h2>
                <p class="not-found-desc">该文章不存在或已被删除</p>
                <button class="back-btn" @click="navigateTo('/community')">返回技术交流</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useCommunity } from '~/composables/useCommunity'
import { useUser } from '~/composables/useUser'

const route = useRoute()
const postId = route.params.id as string

const { getPostDetail, likePost, unlikePost } = useCommunity()
const { addFavorite, cancelFavorite } = useUser()

// 状态
const post = ref<any>(null)
const relatedPosts = ref<any[]>([])
const comments = ref<any[]>([])
const loading = ref(true)
const notFound = ref(false)

// 方法
const loadPostDetail = async () => {
    loading.value = true
    try {
        const { data, code } = await getPostDetail(postId)
        if (code === 200 && data) {
            post.value = data
        } else if (code === 404) {
            notFound.value = true
        }
    } catch (error) {
        console.error('加载文章详情失败:', error)
        notFound.value = true
    } finally {
        loading.value = false
    }
}

const loadRelatedPosts = async () => {
    // 加载相关文章（简单实现，加载最新文章）
    const { data, code } = await useCommunity().getPostList({ page: 1, pageSize: 5 })
    if (code === 200 && data) {
        relatedPosts.value = (data as any).list?.filter((p: any) => p.id !== postId) || []
    }
}

const toggleLike = async () => {
    if (!post.value) return

    try {
        if (post.value.isLiked) {
            await unlikePost(post.value.id)
            post.value.isLiked = false
            post.value.likeCount--
            ElMessage.success('已取消点赞')
        } else {
            await likePost(post.value.id)
            post.value.isLiked = true
            post.value.likeCount++
            ElMessage.success('点赞成功')
        }
    } catch (error) {
        console.error('点赞操作失败:', error)
        ElMessage.error('操作失败，请重试')
    }
}

const toggleFavorite = async () => {
    if (!post.value) return

    try {
        if (post.value.isFavorited) {
            await cancelFavorite({ type: 'post', resourceId: post.value.id })
            post.value.isFavorited = false
            ElMessage.success('已取消收藏')
        } else {
            await addFavorite({ type: 'post', resourceId: post.value.id })
            post.value.isFavorited = true
            ElMessage.success('收藏成功')
        }
    } catch (error) {
        console.error('收藏操作失败:', error)
        ElMessage.error('操作失败，请重试')
    }
}

const sharePost = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url).then(() => {
        ElMessage.success('链接已复制到剪贴板')
    }).catch(() => {
        ElMessage.info(`分享链接：${url}`)
    })
}

const formattedContent = computed(() => {
    if (!post.value?.content) return ''
    // 将 markdown 转换为 HTML
    return post.value.content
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

onMounted(() => {
    loadPostDetail()
    loadRelatedPosts()
})
</script>

<style scoped>
.post-detail-page {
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
    gap: 24px;
    align-items: center;
}

.author-info {
    display: flex;
    align-items: center;
    gap: 12px;
}

.author-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: white;
    color: #667eea;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 600;
}

.author-detail {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.author-name {
    font-size: 15px;
    color: white;
    font-weight: 600;
}

.author-bio {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.8);
}

.meta-item {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
}

/* 主容器 */
.main-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: grid;
    grid-template-columns: 1fr 280px;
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

/* 标签区域 */
.tags-section {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 16px 24px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.tag {
    background: #f0f3ff;
    color: #667eea;
    padding: 6px 14px;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
}

/* 文章正文 */
.article-content {
    font-size: 15px;
    line-height: 1.8;
    color: #333;
}

.article-content h1 {
    font-size: 24px;
    font-weight: 700;
    color: #1a1a1a;
    margin: 32px 0 20px;
}

.article-content h2 {
    font-size: 20px;
    font-weight: 600;
    color: #1a1a1a;
    margin: 28px 0 16px;
}

.article-content h3 {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin: 24px 0 12px;
}

.article-content strong {
    font-weight: 600;
    color: #1a1a1a;
}

.article-content code {
    background: #f5f5f5;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: 'Consolas', 'Monaco', monospace;
    font-size: 14px;
    color: #e83e8c;
}

.article-content pre {
    background: #282c34;
    padding: 16px;
    border-radius: 8px;
    overflow-x: auto;
    margin: 16px 0;
}

.article-content pre code {
    background: transparent;
    color: #abb2bf;
    padding: 0;
}

/* 互动功能区 */
.interaction-section {
    background: white;
    border-radius: 12px;
    padding: 20px 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.interaction-actions {
    display: flex;
    gap: 12px;
}

.action-btn {
    padding: 10px 20px;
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

.action-btn.liked {
    background: #667eea;
    color: white;
}

/* 评论区 */
.comment-section {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.comment-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.no-comment {
    text-align: center;
    color: #8c8c8c;
    padding: 40px 20px;
}

.comment-item {
    display: flex;
    gap: 12px;
    padding: 16px;
    background: #f9fafb;
    border-radius: 8px;
}

.comment-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: 600;
    flex-shrink: 0;
}

.comment-content {
    flex: 1;
}

.comment-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
}

.comment-author {
    font-size: 14px;
    color: #1a1a1a;
    font-weight: 600;
}

.comment-date {
    font-size: 13px;
    color: #8c8c8c;
}

.comment-text {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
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

.author-card {
    text-align: center;
    padding: 20px 10px;
}

.author-card-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    font-weight: 600;
    margin: 0 auto 16px;
}

.author-card-name {
    font-size: 18px;
    color: #1a1a1a;
    font-weight: 600;
    margin-bottom: 8px;
}

.author-card-bio {
    font-size: 14px;
    color: #8c8c8c;
    line-height: 1.6;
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
        gap: 12px;
    }

    .author-info {
        width: 100%;
    }
}
</style>
