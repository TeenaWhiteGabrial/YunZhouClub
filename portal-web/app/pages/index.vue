<template>
  <div class="w-full">
    <!-- 手动渲染组件 -->
    <template v-if="post?.id && Array.isArray(post?.pageAndComponentList)">
      <component
        v-for="(item, index) in post.pageAndComponentList"
        :key="index"
        :is="getComponent(item.component)"
        v-bind="item.props"
        @custom-event="handleCustomEvent"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
  interface pageConfigType {
    id: string
    pageAndComponentList:componentType[]
  }

  interface componentType {
    component: string
    props: any
  }

  interface customEventPayloadType {
    eventName: string
    data: any
  }
  const { data } = await useAsyncData('pageShanghe', () => useSimpleFetch(`/api/page/config`,{
      withBaseRouter: true,
      query: {
        code: `${useRequestURL().protocol}//${useRequestURL().host}${useRequestURL().pathname}`,//useRuntimeConfig().public.projectKey || useRequestURL().host
      }
    }
  ))
  const post = ref<pageConfigType>({
    id: '',
    pageAndComponentList: []
  })
  if (data.value.code === 200) {
    post.value = data.value.data
  } else {
    console.log('获取页面异常：',data.value.msg || data.value.message )
  }

  function handleCustomEvent(payload: customEventPayloadType){
    if(payload.eventName === 'viewAllGoods'){
      autoNavigate(payload.data)
    }
  }
</script>