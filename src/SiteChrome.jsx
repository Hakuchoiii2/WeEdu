import React, { useContext } from 'react'
import { HeaderAccount } from './Account'
import { CartIcon } from './Shop'
import ThemeSwitch from './ThemeSwitch'
import { FieldControl, State } from './controls.jsx'

const INFO_TOPICS = new Set(['Web', 'Design', 'Data', 'Skills'])

function isNavActive(page = '', target) {
  if (target === 'home') return page === 'Home' || page === 'Member'
  if (target === 'explore') return page === 'Explore' || INFO_TOPICS.has(page)
  if (target === 'catalog') return page === 'Catalog' || page === 'Search' || page === 'Detail' || page.startsWith('course/')
  if (target === 'dashboard') return page === 'Dashboard' || page === 'Lesson'
  return false
}

export function LightHeader() {
  const { page } = useContext(State)
  const navItems = [
    { action: 'home', label: 'Trang chủ' },
    { action: 'explore', label: 'Khám phá' },
    { action: 'catalog', label: 'Khóa học' },
    { action: 'dashboard', label: 'Lộ trình' }
  ]

  return (
    <header className="content-stretch flex flex-col items-center relative shrink-0 w-[1920px]" style={{ backgroundImage: "linear-gradient(90deg, rgb(11, 21, 16) 0%, rgb(11, 21, 16) 100%)" }} data-name="HEADER">
      <div className="h-[137px] relative shrink-0 w-full" data-name="1920px Desktop Container / Canvas Frame">
        <div className="absolute bg-[#08542c] border-[#1b6338] border-b border-solid content-stretch flex h-[40px] items-center justify-between left-0 pb-px pl-[120px] pr-[119.99px] right-0 top-0" data-name="Header Component">
          <div className="relative shrink-0" data-name="Container">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
              <div className="relative shrink-0 size-[14px]" data-name="SVG">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/3918d.svg" />
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[#bcb88a] whitespace-nowrap">
                  <p className="leading-[16px]">Đồ án môn học IE106 - Trường Đại học Công nghệ Thông tin (UIT) | Website học trực tuyến</p>
                </div>
              </div>
            </div>
          </div>
          <a href="#Contact" className="relative shrink-0" data-name="Link">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center relative size-full">
              <div className="relative shrink-0 size-[14px]" data-name="SVG">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/edba5.svg" />
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(245,245,240,0.9)] whitespace-nowrap">
                  <p>
                    <span className="leading-[16px] text-[#bcb88a]">Liên hệ:</span>
                    <span className="leading-[16px]">{` `}</span>
                    <span className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[16px] not-italic text-white">1900 1234</span>
                  </p>
                </div>
              </div>
            </div>
          </a>
        </div>
        <div className="absolute bg-[#014421] border-[#355e3b] border-b border-solid content-stretch flex items-center justify-between left-0 min-h-[80px] pb-px px-[120px] right-0 top-[40px]" data-name="Header">
          <div className="relative shrink-0" data-name="Left Section: Logo & Main Navigation">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[40px] items-center relative size-full">
              <div data-action="home" role="button" tabIndex={0} aria-label="WeEdu Trang chủ" className="content-stretch flex items-center py-[4px] relative shrink-0" data-name="Link - Logo">
                <div className="h-[88px] max-h-[92px] max-w-[156.44px] relative shrink-0 w-[156.44px]" data-name="WeEdu Logo">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="WeEdu" className="absolute left-0 max-w-none size-full top-0" src="/assets/ed919.png" />
                  </div>
                </div>
              </div>
              <nav aria-label="Điều hướng chính" className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Navigation Links">
                {navItems.map(({ action, label, dropdown }) => {
                  const active = isNavActive(page, action)
                  return (
                    <div
                      key={action}
                      data-action={action}
                      role="button"
                      tabIndex={0}
                      aria-label={label}
                      aria-current={active ? 'page' : undefined}
                      className={`site-nav-link content-stretch flex items-center py-[8px] px-[10px] relative shrink-0 ${active ? 'is-active' : ''}`}
                      data-name={dropdown ? 'Dropdown: Danh mục' : 'Link'}
                    >
                      <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
                        <span className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[22.5px] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                          {label}
                        </span>
                        {dropdown && (
                          <span className="relative shrink-0 size-[16px]" data-name="SVG">
                            <img alt="" className="block size-full" src="/assets/5d852.svg" />
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </nav>
            </div>
          </div>
          <div className="flex-[1_0_0] max-w-[544px] min-w-px relative" data-name="Center Section: Prominent Search Bar:margin">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start max-w-[inherit] px-[32px] relative size-full">
              <div className="content-stretch flex flex-col items-start max-w-[480px] relative shrink-0 w-full" data-name="Center Section: Prominent Search Bar">
                <div className="border border-[#355e3b] border-solid content-stretch flex h-[44px] items-start justify-center overflow-clip pl-[45px] pr-[17px] py-[13.5px] relative rounded-[9999px] shrink-0 w-full" data-name="Input">
                  <div aria-hidden className="absolute bg-[#013220] inset-0 pointer-events-none rounded-[9999px]" />
                  <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(188,184,138,0.6)] w-full">
                        <p className="leading-[normal]">Tìm kiếm khóa học, kỹ năng...</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_2px_4px_1px_rgba(0,0,0,0.05)]" />
                  <FieldControl field="search" label="Tìm kiếm khóa học, kỹ năng..." hint="Tìm kiếm khóa học, kỹ năng..." />
                </div>
                <div className="absolute bottom-0 content-stretch flex items-center left-0 pl-[16px] top-0 pointer-events-none" data-name="Container">
                  <div className="relative shrink-0 size-[20px]" data-name="SVG">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/4cf4c.svg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative shrink-0" data-name="Right Section: Actions & Utilities">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
              <ThemeSwitch />
              <CartIcon />
              <div className="bg-[#355e3b] h-[24px] relative shrink-0 w-px" data-name="Divider" />
              <HeaderAccount />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
