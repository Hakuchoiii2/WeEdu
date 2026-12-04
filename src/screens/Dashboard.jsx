import DashboardPart1 from './DashboardPart1.jsx'
import Footer from './Footer.jsx'
import { LightHeader } from '../SiteChrome'

export default function Dashboard() {
  return (
    <div className="bg-[#f8faf8] content-stretch flex flex-col items-start relative w-[1920px]" data-name="WeEdu - Quản lý khóa học (Light Mode)">
      <LightHeader />
      <div className="relative shrink-0 w-[1920px]">
        <DashboardPart1 />
      </div>
      <Footer />
    </div>
  )
}

