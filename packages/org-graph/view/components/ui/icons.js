/**
 * 轻量图标集（Vue 2 函数式组件，内联 SVG，不依赖 @element-plus/icons-vue）。
 * 覆盖原图谱用到的全部图标名：Sort / Fold / User / OfficeBuilding / InfoFilled /
 * ZoomIn / ZoomOut / Aim / Close / Document / Download / RefreshLeft / View /
 * Search / TopRight / Monitor / Refresh。
 */
const svg = (h, ctx, children) => {
  const data = ctx.data || {}
  return h(
    'svg',
    {
      ...data,
      class: ['og-ico', data.class],
      attrs: {
        ...(data.attrs || {}),
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 1.8,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true'
      }
    },
    children
  )
}
const path = (h, d) => h('path', { attrs: { d } })
const circle = (h, cx, cy, r) => h('circle', { attrs: { cx, cy, r } })
const rect = (h, x, y, w, hh, rx) => h('rect', { attrs: { x, y, width: w, height: hh, rx: rx || 0 } })
const line = (h, x1, y1, x2, y2) => h('line', { attrs: { x1, y1, x2, y2 } })

const mk = (build) => ({
  functional: true,
  render(h, ctx) {
    return svg(h, ctx, build(h))
  }
})

export const Sort = mk((h) => [
  path(h, 'M8 4v16M8 4L4 8M8 4l4 4'),
  path(h, 'M16 20V4M16 20l-4-4M16 20l4-4')
])
export const Fold = mk((h) => [
  path(h, 'M4 5h16M4 12h9M4 19h16'),
  path(h, 'M17 9l3 3-3 3')
])
export const User = mk((h) => [
  circle(h, 12, 8, 4),
  path(h, 'M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6')
])
export const OfficeBuilding = mk((h) => [
  rect(h, 4, 3, 16, 18, 1),
  path(h, 'M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3')
])
export const InfoFilled = mk((h) => [
  circle(h, 12, 12, 9),
  path(h, 'M12 11v5'),
  line(h, 12, 7.8, 12.01, 7.8)
])
export const ZoomIn = mk((h) => [
  circle(h, 11, 11, 7),
  line(h, 16.5, 16.5, 21, 21),
  path(h, 'M8 11h6M11 8v6')
])
export const ZoomOut = mk((h) => [
  circle(h, 11, 11, 7),
  line(h, 16.5, 16.5, 21, 21),
  path(h, 'M8 11h6')
])
export const Aim = mk((h) => [
  circle(h, 12, 12, 7),
  line(h, 12, 2, 12, 6),
  line(h, 12, 18, 12, 22),
  line(h, 2, 12, 6, 12),
  line(h, 18, 12, 22, 12),
  circle(h, 12, 12, 1.6)
])
export const Close = mk((h) => [path(h, 'M6 6l12 12M18 6L6 18')])
export const Document = mk((h) => [
  path(h, 'M6 3h8l4 4v14H6z'),
  path(h, 'M14 3v4h4'),
  path(h, 'M9 12h6M9 16h6')
])
export const Download = mk((h) => [
  path(h, 'M12 3v12M12 15l-4-4M12 15l4-4'),
  path(h, 'M4 17v3h16v-3')
])
export const RefreshLeft = mk((h) => [
  path(h, 'M4 12a8 8 0 1 0 2.6-5.9'),
  path(h, 'M4 4v4h4')
])
export const Refresh = mk((h) => [
  path(h, 'M20 12a8 8 0 1 1-2.6-5.9'),
  path(h, 'M20 4v4h-4')
])
export const View = mk((h) => [
  path(h, 'M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z'),
  circle(h, 12, 12, 2.8)
])
export const Search = mk((h) => [
  circle(h, 11, 11, 7),
  line(h, 16.5, 16.5, 21, 21)
])
export const TopRight = mk((h) => [
  path(h, 'M7 17L17 7M9 7h8v8')
])
export const Monitor = mk((h) => [
  rect(h, 3, 4, 18, 12, 2),
  path(h, 'M8 20h8M12 16v4')
])
export const Upload = mk((h) => [
  path(h, 'M12 15V3M12 3L8 7M12 3l4 4'),
  path(h, 'M4 17v3h16v-3')
])
export const Setting = mk((h) => [
  circle(h, 12, 12, 3),
  path(h, 'M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.56-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.08a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.08a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.56 1.03z')
])

export const ICONS = {
  Sort, Fold, User, OfficeBuilding, InfoFilled, ZoomIn, ZoomOut, Aim, Close,
  Document, Download, RefreshLeft, Refresh, View, Search, TopRight, Monitor, Setting, Upload
}
