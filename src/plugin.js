// Copyright (c) 2026 echodyn
// SPDX-License-Identifier: MIT
import { THEMES_AREA } from '@hermes/plugin-sdk'

// Replaced at build time. Hermes loads only the resulting ESM file.
const theme = __DESKTOP_THEME__

export default {
  id: theme.name,
  name: theme.label,
  register(ctx) {
    ctx.register({ id: theme.name, area: THEMES_AREA, data: theme })
  }
}
