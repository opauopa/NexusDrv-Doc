<template>
  <div v-if="visible" class="qq-modal-overlay" @click.self="close">
    <div class="qq-modal">
      <button class="qq-modal-close" @click="close">✕</button>
      <div class="qq-modal-icon">
        <svg viewBox="0 0 48 48" width="56" height="56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="24" fill="#12B7F5"/>
          <path d="M24 8C15.163 8 8 14.716 8 23c0 4.785 2.338 9.04 5.998 11.888-.3 1.07-.944 2.73-2.498 3.712 0 0 3.5.3 6.5-2 1.23.378 2.56.6 3.94.6h.12c8.837 0 16-6.716 16-15S32.837 8 24 8z" fill="white"/>
        </svg>
      </div>
      <h3>加入官方 QQ 交流群</h3>
      <p class="qq-modal-desc">获取最新资讯、技术支持与授权服务</p>
      <div class="qq-number">{{ qqNumber }}</div>
      <button class="qq-copy-btn" @click="copyQQ">{{ copied ? '已复制 ✓' : '复制群号' }}</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  visible: Boolean,
  qqNumber: {
    type: String,
    default: '123456789',
  },
})
const emit = defineEmits(['close'])

const copied = ref(false)

function close() {
  emit('close')
}

function copyQQ() {
  navigator.clipboard.writeText(props.qqNumber).then(() => {
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  })
}
</script>

<style scoped>
.qq-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  backdrop-filter: blur(4px);
}

.qq-modal {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  padding: 40px 48px;
  min-width: 320px;
  text-align: center;
  position: relative;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.3);
}

.qq-modal-close {
  position: absolute;
  top: 14px;
  right: 16px;
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: var(--vp-c-text-2);
  line-height: 1;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background 0.2s;
}

.qq-modal-close:hover {
  background: var(--vp-c-default-soft);
}

.qq-modal-icon {
  margin-bottom: 16px;
}

.qq-modal h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 8px;
  border: none;
  padding: 0;
}

.qq-modal-desc {
  color: var(--vp-c-text-2);
  font-size: 14px;
  margin: 0 0 20px;
}

.qq-number {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: 4px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-radius: 10px;
  padding: 12px 24px;
  margin-bottom: 20px;
  display: inline-block;
}

.qq-copy-btn {
  background: var(--vp-c-brand-1);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 28px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.qq-copy-btn:hover {
  opacity: 0.85;
}
</style>
