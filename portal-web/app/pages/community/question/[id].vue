<template>
    <div class="question-detail-page">
        <!-- 加载状态 -->
        <div v-if="loading" class="loading-state">
            <div class="loading-spinner">加载中...</div>
        </div>

        <template v-else-if="question">
            <!-- 页面标题 -->
            <div class="page-header">
                <div class="page-header-content">
                    <div class="breadcrumb">
                        <span @click="navigateTo('/community')">技术交流</span>
                        <span class="separator">/</span>
                        <span @click="navigateTo('/community')">技术问答</span>
                        <span class="separator">/</span>
                        <span>问题详情</span>
                    </div>
                    <div class="question-header">
                        <span class="question-status" :class="question.status">
                            {{ getStatusLabel(question.status) }}
                        </span>
                        <h1 class="page-title">{{ question.title }}</h1>
                    </div>
                    <div class="page-meta">
                        <div class="author-info">
                            <span class="author-avatar">{{ question.author.nickname.charAt(0) }}</span>
                            <div class="author-detail">
                                <span class="author-name">{{ question.author.nickname }}</span>
                                <span class="author-role">提问者</span>
                            </div>
                        </div>
                        <span class="meta-item">📅 {{ formatDate(question.createdAt) }}</span>
                        <span class="meta-item">👁 {{ formatNumber(question.viewCount) }} 浏览</span>
                    </div>
                </div>
            </div>

            <!-- 主要内容区 -->
            <div class="main-container">
                <!-- 左侧内容区 -->
                <main class="content-area">
                    <!-- 问题标签 -->
                    <div class="tags-section">
                        <span
                            v-for="tag in question.tags"
                            :key="tag.id"
                            class="tag"
                        >
                            # {{ tag.name }}
                        </span>
                    </div>

                    <!-- 问题描述 -->
                    <div class="content-section">
                        <div class="section-header">
                            <h2 class="section-title">📝 问题描述</h2>
                        </div>
                        <div class="question-content" v-html="formattedContent"></div>
                    </div>

                    <!-- 回答列表 -->
                    <div class="answers-section">
                        <div class="section-header">
                            <h2 class="section-title">
                                💡 回答 <span class="answer-count">({{ question.answers?.length || 0 }})</span>
                            </h2>
                        </div>

                        <!-- 最佳答案 -->
                        <div
                            v-if="bestAnswer"
                            class="answer-item best-answer"
                        >
                            <div class="best-answer-badge">🏆 最佳答案</div>
                            <div class="answer-content-wrapper">
                                <div class="answer-avatar">{{ question.author.nickname.charAt(0) }}</div>
                                <div class="answer-body">
                                    <div class="answer-header">
                                        <span class="answer-author">{{ bestAnswer.author.nickname }}</span>
                                        <span class="answer-date">{{ formatDate(bestAnswer.createdAt) }}</span>
                                    </div>
                                    <div class="answer-text" v-html="formatAnswer(bestAnswer.content)"></div>
                                    <div class="answer-actions">
                                        <button class="action-btn" @click="likeAnswer(bestAnswer)">
                                            ❤️ {{ bestAnswer.likeCount }}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- 其他回答 -->
                        <div
                            v-for="answer in otherAnswers"
                            :key="answer.id"
                            class="answer-item"
                        >
                            <div class="answer-content-wrapper">
                                <div class="answer-avatar">{{ answer.author.nickname.charAt(0) }}</div>
                                <div class="answer-body">
                                    <div class="answer-header">
                                        <span class="answer-author">{{ answer.author.nickname }}</span>
                                        <span class="answer-date">{{ formatDate(answer.createdAt) }}</span>
                                    </div>
                                    <div class="answer-text" v-html="formatAnswer(answer.content)"></div>
                                    <div class="answer-actions">
                                        <button class="action-btn" @click="likeAnswer(answer)">
                                            ❤️ {{ answer.likeCount }}
                                        </button>
                                        <button
                                            v-if="isQuestionAuthor"
                                            class="action-btn best-btn"
                                            @click="setAsBestAnswer(answer)"
                                        >
                                            设为最佳
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- 无回答状态 -->
                        <div v-if="question.answers?.length === 0" class="no-answer">
                            <div class="no-answer-icon">💡</div>
                            <p class="no-answer-text">暂无回答，快来分享你的解决方案吧~</p>
                        </div>
                    </div>

                    <!-- 回答输入区 -->
                    <div class="answer-input-section">
                        <div class="section-header">
                            <h2 class="section-title">✍️ 你的回答</h2>
                        </div>
                        <textarea
                            v-model="answerContent"
                            class="answer-textarea"
                            placeholder="写下你的回答，帮助提问者解决问题..."
                            rows="6"
                        ></textarea>
                        <div class="answer-submit">
                            <button class="submit-btn" @click="submitAnswer">提交回答</button>
                        </div>
                    </div>
                </main>

                <!-- 右侧边栏 -->
                <aside class="right-sidebar">
                    <!-- 相关问题 -->
                    <div class="widget">
                        <div class="widget-title">相关问题</div>
                        <div class="related-list">
                            <div
                                v-for="related in relatedQuestions"
                                :key="related.id"
                                class="related-item"
                                @click="navigateTo(`/community/question/${related.id}`)"
                            >
                                <span class="related-title">{{ related.title }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- 热门标签 -->
                    <div class="widget">
                        <div class="widget-title">热门标签</div>
                        <div class="tag-cloud">
                            <div
                                v-for="tag in hotTags"
                                :key="tag.id"
                                class="tag-item"
                                @click="navigateTo('/community')"
                            >
                                {{ tag.name }}
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </template>

        <!-- 404 状态 -->
        <div v-else-if="notFound" class="not-found">
            <div class="not-found-content">
                <div class="not-found-icon">❓</div>
                <h2 class="not-found-title">问题不存在</h2>
                <p class="not-found-desc">该问题不存在或已被删除</p>
                <button class="back-btn" @click="navigateTo('/community')">返回技术交流</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useCommunity } from '~/composables/useCommunity'
import { useAuth } from '~/composables/useAuth'

const route = useRoute()
const questionId = route.params.id as string

const { getQuestionDetail, createAnswer, likeAnswer: likeAnswerApi, setBestAnswer } = useCommunity()
const { user } = useAuth()

// 状态
const question = ref<any>(null)
const relatedQuestions = ref<any[]>([])
const hotTags = ref<any[]>([])
const loading = ref(true)
const notFound = ref(false)

// 回答相关
const answerContent = ref('')

// 方法
const loadQuestionDetail = async () => {
    loading.value = true
    try {
        const { data, code } = await getQuestionDetail(questionId)
        if (code === 200 && data) {
            question.value = data
        } else if (code === 404) {
            notFound.value = true
        }
    } catch (error) {
        console.error('加载问题详情失败:', error)
        notFound.value = true
    } finally {
        loading.value = false
    }
}

const loadRelatedQuestions = async () => {
    const { data, code } = await useCommunity().getQuestionList({ page: 1, pageSize: 5 })
    if (code === 200 && data) {
        relatedQuestions.value = (data as any).list?.filter((q: any) => q.id !== questionId) || []
    }
}

const loadHotTags = async () => {
    const { data, code } = await useCommunity().getHotTags(10)
    if (code === 200 && data) {
        hotTags.value = data || []
    }
}

const bestAnswer = computed(() => {
    return question.value?.answers?.find((a: any) => a.isBestAnswer)
})

const otherAnswers = computed(() => {
    return question.value?.answers?.filter((a: any) => !a.isBestAnswer) || []
})

const isQuestionAuthor = computed(() => {
    return user.value?.userId === question.value?.author?.userId
})

const submitAnswer = async () => {
    if (!answerContent.value.trim()) {
        ElMessage.warning('请输入回答内容')
        return
    }

    try {
        await createAnswer(questionId, { content: answerContent.value })
        ElMessage.success('回答成功')
        answerContent.value = ''
        loadQuestionDetail()
    } catch (error) {
        console.error('提交回答失败:', error)
        ElMessage.error('提交失败，请重试')
    }
}

const likeAnswer = async (answer: any) => {
    try {
        await likeAnswerApi(answer.id)
        answer.likeCount++
        ElMessage.success('点赞成功')
    } catch (error) {
        console.error('点赞失败:', error)
        ElMessage.error('操作失败')
    }
}

const setAsBestAnswer = async (answer: any) => {
    try {
        await setBestAnswer(questionId, answer.id)
        question.value.answers.forEach((a: any) => {
            a.isBestAnswer = a.id === answer.id
        })
        ElMessage.success('已设为最佳答案')
    } catch (error) {
        console.error('设置最佳答案失败:', error)
        ElMessage.error('操作失败')
    }
}

const formattedContent = computed(() => {
    if (!question.value?.content) return ''
    return question.value.content
        .replace(/# (.+)/g, '<h1>$1</h1>')
        .replace(/## (.+)/g, '<h2>$1</h2>')
        .replace(/### (.+)/g, '<h3>$1</h3>')
        .replace(/\*\*(.+)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br/>')
})

const formatAnswer = (content: string) => {
    return content
        .replace(/\*\*(.+)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br/>')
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

onMounted(() => {
    loadQuestionDetail()
    loadRelatedQuestions()
    loadHotTags()
})
</script>

<style scoped>
.question-detail-page {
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

.question-header {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 16px;
}

.question-status {
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 600;
    flex-shrink: 0;
}

.question-status.open {
    background: rgba(255, 255, 255, 0.2);
    color: white;
}

.question-status.answered {
    background: rgba(255, 255, 255, 0.2);
    color: white;
}

.question-status.resolved {
    background: rgba(255, 255, 255, 0.3);
    color: white;
}

.page-title {
    font-size: 24px;
    font-weight: 700;
    color: white;
    line-height: 1.4;
    flex: 1;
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

.author-role {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.7);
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

.content-section,
.answers-section,
.answer-input-section {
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
    font-size: 18px;
    font-weight: 700;
    color: #1a1a1a;
}

.answer-count {
    color: #8c8c8c;
    font-weight: 400;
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

/* 问题内容 */
.question-content {
    font-size: 15px;
    line-height: 1.8;
    color: #333;
}

/* 回答区域 */
.answer-item {
    padding: 20px;
    background: #f9fafb;
    border-radius: 8px;
    margin-bottom: 16px;
}

.answer-item:last-child {
    margin-bottom: 0;
}

.answer-item.best-answer {
    background: linear-gradient(135deg, #f6ffed 0%, #e8f0ff 100%);
    border: 2px solid #52c41a;
}

.best-answer-badge {
    display: inline-block;
    background: #52c41a;
    color: white;
    padding: 4px 12px;
    border-radius: 4px;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 12px;
}

.answer-content-wrapper {
    display: flex;
    gap: 16px;
}

.answer-avatar {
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
    flex-shrink: 0;
}

.answer-body {
    flex: 1;
}

.answer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.answer-author {
    font-size: 15px;
    color: #1a1a1a;
    font-weight: 600;
}

.answer-date {
    font-size: 13px;
    color: #8c8c8c;
}

.answer-text {
    font-size: 15px;
    line-height: 1.8;
    color: #333;
    margin-bottom: 16px;
}

.answer-actions {
    display: flex;
    gap: 12px;
}

.action-btn {
    padding: 8px 16px;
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

.action-btn.best-btn {
    background: white;
    border-color: #52c41a;
    color: #52c41a;
}

.action-btn.best-btn:hover {
    background: #52c41a;
    color: white;
}

/* 无回答状态 */
.no-answer {
    text-align: center;
    padding: 40px 20px;
    background: #f9fafb;
    border-radius: 8px;
}

.no-answer-icon {
    font-size: 48px;
    margin-bottom: 16px;
}

.no-answer-text {
    font-size: 15px;
    color: #8c8c8c;
}

/* 回答输入区 */
.answer-textarea {
    width: 100%;
    padding: 16px;
    border: 1px solid #d9d9d9;
    border-radius: 8px;
    font-size: 15px;
    font-family: inherit;
    resize: vertical;
    outline: none;
    transition: border-color 0.2s;
}

.answer-textarea:focus {
    border-color: #667eea;
}

.answer-submit {
    margin-top: 16px;
    display: flex;
    justify-content: flex-end;
}

.submit-btn {
    padding: 12px 32px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.2s;
}

.submit-btn:hover {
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
        font-size: 18px;
    }

    .question-header {
        flex-direction: column;
        gap: 8px;
    }

    .page-meta {
        flex-direction: column;
        gap: 12px;
    }

    .answer-content-wrapper {
        flex-direction: column;
    }
}
</style>
