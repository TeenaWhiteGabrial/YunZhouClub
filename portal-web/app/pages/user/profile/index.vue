<template>
    <div class="profile-page">
        <!-- 页面标题 -->
        <div class="page-header">
            <div class="page-header-content">
                <h1 class="page-title">个人中心</h1>
                <p class="page-desc">管理您的个人信息和权限设置</p>
            </div>
        </div>

        <!-- 主要内容区 -->
        <div class="main-container">
            <!-- 左侧导航 -->
            <aside class="profile-sidebar">
                <div class="user-card">
                    <div class="user-avatar">{{ userInfo.nickname?.charAt(0) || 'U' }}</div>
                    <div class="user-name">{{ userInfo.nickname || userInfo.username }}</div>
                    <div class="user-level">
                        <span class="level-badge" :class="userInfo.docPermissionLevel">
                            {{ getPermissionLevelName(userInfo.docPermissionLevel) }}
                        </span>
                    </div>
                </div>

                <nav class="profile-nav">
                    <div
                        v-for="tab in navTabs"
                        :key="tab.key"
                        class="nav-item"
                        :class="{ active: activeTab === tab.key }"
                        @click="activeTab = tab.key"
                    >
                        {{ tab.label }}
                    </div>
                </nav>
            </aside>

            <!-- 右侧内容区 -->
            <main class="content-area">
                <!-- 个人资料 -->
                <div v-if="activeTab === 'profile'" class="profile-section">
                    <div class="section-header">
                        <h2 class="section-title">👤 个人资料</h2>
                    </div>

                    <div class="profile-form">
                        <div class="form-item">
                            <label class="form-label">用户名</label>
                            <div class="form-value">{{ userInfo.username }}</div>
                        </div>

                        <div class="form-item">
                            <label class="form-label">昵称</label>
                            <input
                                v-model="formData.nickname"
                                type="text"
                                class="form-input"
                                placeholder="请输入昵称"
                            />
                        </div>

                        <div class="form-item">
                            <label class="form-label">手机号</label>
                            <div class="form-input-wrapper">
                                <input
                                    v-model="formData.phone"
                                    type="text"
                                    class="form-input"
                                    placeholder="请输入手机号"
                                />
                                <button class="bind-btn" @click="bindPhone">
                                    {{ userInfo.phone ? '更换' : '绑定' }}
                                </button>
                            </div>
                        </div>

                        <div class="form-item">
                            <label class="form-label">邮箱</label>
                            <div class="form-input-wrapper">
                                <input
                                    v-model="formData.email"
                                    type="email"
                                    class="form-input"
                                    placeholder="请输入邮箱"
                                />
                                <button class="bind-btn" @click="bindEmail">
                                    {{ userInfo.email ? '更换' : '绑定' }}
                                </button>
                            </div>
                        </div>

                        <div class="form-item">
                            <label class="form-label">头像</label>
                            <div class="avatar-upload">
                                <div class="current-avatar">
                                    <span class="avatar-preview">{{ formData.nickname?.charAt(0) || 'U' }}</span>
                                </div>
                                <button class="upload-btn" @click="uploadAvatar">上传头像</button>
                            </div>
                        </div>

                        <div class="form-actions">
                            <button class="submit-btn" @click="saveProfile">保存修改</button>
                        </div>
                    </div>
                </div>

                <!-- 我的权限 -->
                <div v-if="activeTab === 'permission'" class="permission-section">
                    <div class="section-header">
                        <h2 class="section-title">🔐 我的权限</h2>
                    </div>

                    <div class="permission-info">
                        <div class="permission-card">
                            <div class="permission-icon">📋</div>
                            <div class="permission-detail">
                                <div class="permission-name">
                                    当前权限级别：
                                    <span class="permission-badge" :class="userInfo.docPermissionLevel">
                                        {{ getPermissionLevelName(userInfo.docPermissionLevel) }}
                                    </span>
                                </div>
                                <div class="permission-desc">
                                    {{ getPermissionDescription(userInfo.docPermissionLevel) }}
                                </div>
                            </div>
                        </div>

                        <div class="permission-list">
                            <h3 class="permission-subtitle">权限说明</h3>
                            <div class="permission-items">
                                <div class="permission-item">
                                    <span class="item-icon">✅</span>
                                    <span class="item-text">浏览公开的政策文件</span>
                                </div>
                                <div class="permission-item">
                                    <span class="item-icon">✅</span>
                                    <span class="item-text">查看权限内的技术文档</span>
                                </div>
                                <div class="permission-item">
                                    <span class="item-icon">✅</span>
                                    <span class="item-text">收藏和分享文档</span>
                                </div>
                                <div class="permission-item">
                                    <span class="item-icon">✅</span>
                                    <span class="item-text">参与技术交流社区互动</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useUser } from '~/composables/useUser'

const { getUserInfo, updateProfile } = useUser()

// 导航标签
const navTabs = [
    { key: 'profile', label: '个人资料' },
    { key: 'permission', label: '我的权限' }
]

const activeTab = ref('profile')

// 用户信息
const userInfo = ref<any>({
    userId: '',
    username: '',
    nickname: '',
    avatar: '',
    phone: '',
    email: '',
    role: 'user',
    docPermissionLevel: 'developer'
})

// 表单数据
const formData = reactive({
    nickname: '',
    phone: '',
    email: ''
})

// 方法
const loadUserInfo = async () => {
    const { data, code } = await getUserInfo()
    if (code === 200 && data) {
        userInfo.value = data
        formData.nickname = data.nickname || ''
        formData.phone = data.phone || ''
        formData.email = data.email || ''
    }
}

const saveProfile = async () => {
    try {
        await updateProfile({
            nickname: formData.nickname,
            phone: formData.phone,
            email: formData.email
        })
        ElMessage.success('保存成功')
        loadUserInfo()
    } catch (error) {
        console.error('保存失败:', error)
        ElMessage.error('保存失败，请重试')
    }
}

const bindPhone = async () => {
    if (!formData.phone) {
        ElMessage.warning('请输入手机号')
        return
    }
    // TODO: 实现绑定手机逻辑
    ElMessage.success('手机号绑定成功')
}

const bindEmail = async () => {
    if (!formData.email) {
        ElMessage.warning('请输入邮箱')
        return
    }
    // TODO: 实现绑定邮箱逻辑
    ElMessage.success('邮箱绑定成功')
}

const uploadAvatar = async () => {
    // TODO: 实现头像上传逻辑
    ElMessage.info('头像上传功能开发中')
}

const getPermissionLevelName = (level: string) => {
    const names: Record<string, string> = {
        developer: '开发者',
        engineer: '工程师',
        admin: '管理员'
    }
    return names[level] || level
}

const getPermissionDescription = (level: string) => {
    const descriptions: Record<string, string> = {
        developer: '可以浏览公开的政策文件和基础技术文档',
        engineer: '可以浏览大部分技术文档和项目资料',
        admin: '可以浏览所有文档，包括管理后台'
    }
    return descriptions[level] || ''
}

onMounted(() => {
    loadUserInfo()
})
</script>

<style scoped>
.profile-page {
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

/* 左侧边栏 */
.profile-sidebar {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.user-card {
    background: white;
    border-radius: 12px;
    padding: 24px;
    text-align: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.user-avatar {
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

.user-name {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 8px;
}

.user-level {
    margin-top: 12px;
}

.level-badge {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 4px;
    font-size: 13px;
    font-weight: 500;
}

.level-badge.developer {
    background: #e8f0ff;
    color: #667eea;
}

.level-badge.engineer {
    background: #fff7e6;
    color: #fa8c16;
}

.level-badge.admin {
    background: #fff1f0;
    color: #f5222d;
}

.profile-nav {
    background: white;
    border-radius: 12px;
    padding: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.nav-item {
    padding: 14px 20px;
    border-radius: 8px;
    font-size: 15px;
    color: #666;
    cursor: pointer;
    transition: all 0.2s;
    font-weight: 500;
}

.nav-item:hover {
    background: #f0f3ff;
    color: #667eea;
}

.nav-item.active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

/* 内容区域 */
.content-area {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.content-area > div {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.section-header {
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid #f0f0f0;
}

.section-title {
    font-size: 18px;
    font-weight: 700;
    color: #1a1a1a;
}

/* 表单样式 */
.profile-form {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.form-item {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.form-label {
    font-size: 14px;
    font-weight: 600;
    color: #1a1a1a;
}

.form-value {
    font-size: 15px;
    color: #666;
    padding: 12px 0;
}

.form-input {
    padding: 12px 16px;
    border: 1px solid #d9d9d9;
    border-radius: 8px;
    font-size: 15px;
    outline: none;
    transition: border-color 0.2s;
}

.form-input:focus {
    border-color: #667eea;
}

.form-input-wrapper {
    display: flex;
    gap: 12px;
}

.form-input-wrapper .form-input {
    flex: 1;
}

.bind-btn {
    padding: 12px 24px;
    background: #f0f3ff;
    color: #667eea;
    border: 1px solid #667eea;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
}

.bind-btn:hover {
    background: #667eea;
    color: white;
}

/* 头像上传 */
.avatar-upload {
    display: flex;
    align-items: center;
    gap: 20px;
}

.current-avatar {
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
}

.avatar-preview {
    display: flex;
    align-items: center;
    justify-content: center;
}

.upload-btn {
    padding: 12px 24px;
    background: white;
    color: #667eea;
    border: 1px solid #667eea;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.upload-btn:hover {
    background: #667eea;
    color: white;
}

.form-actions {
    padding-top: 24px;
    border-top: 1px solid #f0f0f0;
}

.submit-btn {
    padding: 14px 40px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.2s;
}

.submit-btn:hover {
    transform: translateY(-2px);
}

/* 权限信息 */
.permission-info {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.permission-card {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 24px;
    background: linear-gradient(135deg, #f0f3ff 0%, #e8f0ff 100%);
    border-radius: 12px;
}

.permission-icon {
    font-size: 48px;
}

.permission-detail {
    flex: 1;
}

.permission-name {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 8px;
}

.permission-badge {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 4px;
    font-size: 14px;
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

.permission-desc {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
}

.permission-list {
    padding-top: 24px;
    border-top: 1px solid #f0f0f0;
}

.permission-subtitle {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 16px;
}

.permission-items {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 12px;
}

.permission-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #f9fafb;
    border-radius: 8px;
}

.item-icon {
    font-size: 20px;
}

.item-text {
    font-size: 14px;
    color: #666;
}

/* 响应式 */
@media (max-width: 768px) {
    .main-container {
        grid-template-columns: 1fr;
    }

    .profile-sidebar {
        display: none;
    }

    .permission-card {
        flex-direction: column;
        text-align: center;
    }

    .form-input-wrapper {
        flex-direction: column;
    }

    .bind-btn {
        width: 100%;
    }
}
</style>
