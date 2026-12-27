<script>
export default {
  name: 'ElRadioGroup',
  props: {
    value: { type: [String, Number, Boolean], default: '' }
  },
  provide() {
    return {
      elRadioGroup: {
        getValue: () => this.value,
        setValue: (v) => {
          this.$emit('input', v)
          this.$emit('change', v)
        }
      }
    }
  }
}
</script>
<template>
  <div class="el-radio-group" role="radiogroup"><slot /></div>
</template>
