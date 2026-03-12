<template>
    <div class="home-page">
        <!-- 政策轮播图 -->
        <HomeBanner
            :content-list="carouselList"
            height="400px"
            effect="fade"
            :navigation="true"
            button-color="#667eea"
        />

        <!-- 主要内容区：楼层化布局 -->
        <main class="main-container">
            <!-- 政策速递 -->
            <section class="content-section">
                <HomePolicyExpress />
            </section>

            <!-- 为你推荐 -->
            <section class="content-section">
                <HomeRecommendation />
            </section>

            <!-- 通知公告 -->
            <section class="content-section">
                <HomeNoticeBoard />
            </section>
        </main>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { usePolicy } from '~/composables/usePolicy'
import HomeBanner from '~/components/Home/Banner.vue'
import HomePolicyExpress from '~/components/Home/PolicyExpress.vue'
import HomeRecommendation from '~/components/Home/Recommendation.vue'
import HomeNoticeBoard from '~/components/Home/NoticeBoard.vue'

const { getPolicyCarousel } = usePolicy()

const carouselList = ref<any[]>([])

// 默认占位图
const DEFAULT_BANNER = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=400&q=80'

const loadCarousel = async () => {
    const { data, code } = await getPolicyCarousel(5)
    if (code === 200 && data) {
        carouselList.value = data.map((item: any) => ({
            src: item.bannerImage || DEFAULT_BANNER,
            title: item.title,
            desc: `${item.docNumber} | ${item.publishDate}`,
            link: `/policy/${item.id}`,
            button: {
                show: true,
                text: '查看详情'
            }
        }))
    }
}

onMounted(() => {
    loadCarousel()
})
</script>

<style scoped>
.home-page {
    min-height: 100vh;
    background: #f5f7fa;
}


/* 主容器 */
.main-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.content-section {
    width: 100%;
}
</style>
