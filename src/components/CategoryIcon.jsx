import CabinRoundedIcon from '@mui/icons-material/CabinRounded'
import BackpackRoundedIcon from '@mui/icons-material/BackpackRounded'
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded'
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded'
import LightbulbRoundedIcon from '@mui/icons-material/LightbulbRounded'
import ForumRoundedIcon from '@mui/icons-material/ForumRounded'
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded'

const icons = {
  review: CabinRoundedIcon,
  gear: BackpackRoundedIcon,
  recipe: RestaurantRoundedIcon,
  qna: HelpOutlineRoundedIcon,
  tip: LightbulbRoundedIcon,
  free: ForumRoundedIcon,
}

function CategoryIcon({ slug, ...props }) {
  const Icon = icons[slug] ?? GridViewRoundedIcon
  return <Icon {...props} />
}

export default CategoryIcon
