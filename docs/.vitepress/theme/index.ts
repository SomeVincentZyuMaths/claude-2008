import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import {
  InjectionKey, LayoutMode, SpotlightStyle,
  NolebaseEnhancedReadabilitiesMenu,
  NolebaseEnhancedReadabilitiesScreenMenu
} from '@nolebase/vitepress-plugin-enhanced-readabilities/client'
import '@nolebase/vitepress-plugin-enhanced-readabilities/client/style.css'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'nav-bar-content-after': () => h(NolebaseEnhancedReadabilitiesMenu),
    'nav-screen-content-after': () => h(NolebaseEnhancedReadabilitiesScreenMenu)
  }),
  enhanceApp({ app }) {
    app.provide(InjectionKey, {
      layoutSwitch: { defaultMode: LayoutMode.Original },
      spotlight: { defaultToggle: true, defaultStyle: SpotlightStyle.Aside }
    })
  }
} satisfies Theme
