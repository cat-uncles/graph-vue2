<script>
export default {
  name: 'ElTabs',
  props: {
    value: { type: [String, Number], default: '' }
  },
  data() {
    return { panes: [] }
  },
  provide() {
    return {
      elTabs: {
        addPane: (p) => {
          this.panes.push(p)
        },
        removePane: (p) => {
          const i = this.panes.indexOf(p)
          if (i >= 0) this.panes.splice(i, 1)
        },
        current: () => this.value
      }
    }
  },
  methods: {
    select(name) {
      this.$emit('input', name)
      this.$emit('tab-click', name)
    }
  }
}
</script>
<template>
  <div class="el-tabs">
    <div class="el-tabs__header" role="tablist">
      <div
        v-for="p in panes"
        :key="String(p.name)"
        class="el-tabs__item"
        :class="{ 'is-active': p.name === value }"
        role="tab"
        @click="select(p.name)"
      >{{ p.label }}</div>
    </div>
    <div class="el-tabs__content"><slot /></div>
  </div>
</template>
