import DefaultTheme from 'vitepress/theme'
import { h, ref } from 'vue'
import QQModal from './QQModal.vue'
import './custom.css'

const showQQ = ref(false)

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () =>
        h(QQModal, {
          visible: showQQ.value,
          qqNumber: '123456789',
          onClose: () => (showQQ.value = false),
        }),
      'nav-bar-content-after': () =>
        h(
          'button',
          {
            class: 'qq-nav-btn',
            onClick: () => (showQQ.value = true),
          },
          '加入交流群'
        ),
    })
  },
  enhanceApp({ router }: any) {
    router.onBeforeRouteChange = (to: string) => {
      if (to === '/join-qq') {
        showQQ.value = true
        return false
      }
    }
  },
}
