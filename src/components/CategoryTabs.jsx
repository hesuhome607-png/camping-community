import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import { categories } from '../data/categories.js'

// 전체 + 카테고리 6개 탭. value가 ''이면 전체.
function CategoryTabs({ value, onChange }) {
  return (
    <Tabs
      value={value}
      onChange={(_, v) => onChange(v)}
      variant="scrollable"
      scrollButtons="auto"
      allowScrollButtonsMobile
      aria-label="카테고리"
      sx={{ borderBottom: 1, borderColor: 'divider' }}
    >
      <Tab value="" label="전체" />
      {categories.map((c) => (
        <Tab key={c.slug} value={c.slug} label={c.label} />
      ))}
    </Tabs>
  )
}

export default CategoryTabs
