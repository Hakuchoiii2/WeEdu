import React, { useContext, useEffect, useRef, useState } from 'react'
import { FieldControl, State } from '../controls.jsx'
import { LightHeader } from '../SiteChrome'
import Footer from './Footer.jsx'

const TOTAL_SECONDS = 645

function formatClock(sec) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0')
}

export default function Lesson() {
  const { profile } = useContext(State)
  const playerRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(285)
  const [speed, setSpeed] = useState(1)
  const [centerTab, setCenterTab] = useState('transcript')
  const [sideTab, setSideTab] = useState('notes')
  const [quizChoice, setQuizChoice] = useState('B')
  const [notes, setNotes] = useState([
    { id: 1, stamp: '01:45', seconds: 105, text: 'Cần chú ý cơ chế rollback tự động khi server trả về lỗi, đảm bảo tính nhất quán dữ liệu người dùng.' },
    { id: 2, stamp: '02:35', seconds: 155, text: 'Cách kết hợp useTransition với Server Actions để bắt trạng thái isPending chính xác.' }
  ])
  const [comments, setComments] = useState([
    { id: 1, author: 'Nguyễn Hoàng Long', initial: 'L', ago: '10 phút trước', text: 'Có ai thử dùng React 19 useOptimistic với form có upload ảnh lớn chưa ạ? Có bị lag bộ nhớ không?', likes: 12 }
  ])

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => {
      setTime(prev => (prev >= TOTAL_SECONDS ? 0 : prev + 1))
    }, 1000 / speed)
    return () => clearInterval(t)
  }, [playing, speed])

  function handleSaveNote() {
    const input = document.querySelector('input[name="note"]')
    const text = input?.value.trim()
    if (!text) return
    setNotes(prev => [{ id: Date.now(), stamp: formatClock(time), seconds: time, text }, ...prev])
    input.value = ''
  }

  function handleSendComment() {
    const input = document.querySelector('input[name="discussion"]')
    const text = input?.value.trim()
    if (!text) return
    const author = profile.name || profile.email?.split('@')[0] || 'Học viên'
    setComments(prev => [{ id: Date.now(), author, initial: author.charAt(0).toUpperCase(), ago: 'Vừa xong', text, likes: 0 }, ...prev])
    input.value = ''
    setSideTab('discuss')
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else playerRef.current?.requestFullscreen?.()
  }

  const progressPct = Math.min(100, Math.max(0, (time / TOTAL_SECONDS) * 100))

  return (
    <div className="bg-[#f8faf8] content-stretch flex flex-col items-start relative w-[1920px]" data-name="WeEdu - Màn hình học Video tương tác (Light Mode)">
      <LightHeader />
      <div className="grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[_1025.94px] overflow-clip relative shrink-0 w-[1920px]" data-name="MainContentLayout (3 Cột)">
        <div className="bg-white border-[#e2e8f0] border-r border-solid col-[1/span_3] content-stretch flex flex-col items-start justify-self-stretch overflow-auto pr-px relative row-1 self-start shrink-0" data-name="Aside">
          <div className="bg-[#f8fafc] border-[#e2e8f0] border-b border-solid relative shrink-0 w-full" data-name="Background+HorizontalBorder">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pb-[17px] pt-[16px] px-[16px] relative size-full">
              <div className="relative shrink-0 w-full" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[11px] tracking-[0.55px] uppercase whitespace-nowrap">
                      <p className="leading-[16px]">KHÓA HỌC CHUYÊN SÂU</p>
                    </div>
                  </div>
                  <div className="bg-[#ecfdf5] border border-[#a7f3d0] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative rounded-[4px] shrink-0" data-name="Background+Border">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">Đang học</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-name="Heading 1">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-full">
                    <p className="leading-[19.25px]">{`Lập trình Web Chuyên Nghiệp với React 19, Next.js & TypeScript`}</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pt-[10px] relative size-full">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[12px] whitespace-nowrap">
                        <p className="leading-[16px]">Hoàn tất 60%</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                        <p className="leading-[16px]">9/15 bài</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#e2e8f0] border border-[#cbd5e1] border-solid h-[8px] overflow-clip relative rounded-[9999px] shrink-0 w-full" data-name="Background+Border">
                    <div className="absolute bg-gradient-to-r from-[#10b981] inset-[0_calc(40.04%-0.2px)_0_calc(0.22%-1px)] rounded-[9999px] to-[#14b8a6]" data-name="Gradient" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white relative shrink-0 w-full" data-name="Background">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start pb-[368.19px] pt-[12px] px-[12px] relative size-full">
              <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Background+Border+Shadow">
                <div className="relative shrink-0 w-full" data-name="Button">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[14px] py-[12px] relative size-full">
                    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                      <div className="bg-[#d1fae5] border border-[#6ee7b7] border-solid content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[24px]" data-name="Background+Border">
                        <div className="h-[7.5px] relative shrink-0 w-[10.5px]" data-name="Container">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/4e442.svg" />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[12px] relative shrink-0" data-name="Margin">
                        <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] whitespace-nowrap">
                              <p className="leading-[16px]">Unit 1: Nền tảng React Server Architecture</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                              <p className="leading-[16.5px]">5 bài - 42 phút</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[6px] relative shrink-0 w-[10.5px]" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/e869e.svg" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Background+Border+Shadow">
                <div className="relative shrink-0 w-full" data-name="Button">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[14px] py-[12px] relative size-full">
                    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                      <div className="bg-[#d1fae5] border border-[#6ee7b7] border-solid content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[24px]" data-name="Background+Border">
                        <div className="h-[7.5px] relative shrink-0 w-[10.5px]" data-name="Container">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/4e442.svg" />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[12px] relative shrink-0" data-name="Margin">
                        <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] whitespace-nowrap">
                              <p className="leading-[16px]">{`Unit 2: Client & Server Component Boundaries`}</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                              <p className="leading-[16.5px]">12 bài - 1 tiếng</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[6px] relative shrink-0 w-[10.5px]" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/e869e.svg" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[rgba(236,253,245,0.5)] border-2 border-[#10b981] border-solid content-stretch flex flex-col items-start overflow-clip p-[2px] relative rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Overlay+Border+Shadow">
                <div className="bg-[rgba(209,250,229,0.7)] border-[#a7f3d0] border-b border-solid relative shrink-0 w-full" data-name="Button">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[13px] pt-[12px] px-[14px] relative size-full">
                    <div className="relative shrink-0" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                        <div className="bg-[#059669] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center pb-[4.5px] pt-[3.5px] relative rounded-[9999px] shrink-0 size-[24px]" data-name="Background+Shadow">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
                            <p className="leading-[16px]">3</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start pl-[12px] relative shrink-0" data-name="Margin">
                          <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Container">
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
                              <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#022c22] text-[12px] whitespace-nowrap">
                                <p className="leading-[16px]">{`Unit 3: Optimistic UI & Server Actions`}</p>
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                              <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#065f46] text-[11px] whitespace-nowrap">
                                <p className="leading-[16.5px]">4 bài - 30 phút</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[6px] relative shrink-0 w-[10.5px]" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/6c92c.svg" />
                    </div>
                  </div>
                </div>
                <div className="bg-white relative shrink-0 w-full" data-name="Background">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start p-[8px] relative size-full">
                    <div className="content-stretch flex items-center justify-between p-[8px] relative rounded-[6px] shrink-0 w-full" data-name="Link">
                      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="Container">
                        <div className="relative shrink-0 size-[12px]" data-name="Container">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/42bb6.svg" />
                        </div>
                        <div className="content-stretch flex flex-col items-start pl-[10px] relative shrink-0" data-name="Margin">
                          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[12px] whitespace-nowrap">
                              <p className="leading-[16px]">Tên bài 1: Giới thiệu Server Components</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0" data-name="Margin">
                        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                          <p className="leading-[16px]">8p12s</p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center justify-between p-[8px] relative rounded-[6px] shrink-0 w-full" data-name="Link">
                      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="Container">
                        <div className="relative shrink-0 size-[12px]" data-name="Container">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/42bb6.svg" />
                        </div>
                        <div className="content-stretch flex flex-col items-start pl-[10px] relative shrink-0" data-name="Margin">
                          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[12px] whitespace-nowrap">
                              <p className="leading-[16px]">{`Tên bài 2: Server Actions & Mutations`}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0" data-name="Margin">
                        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                          <p className="leading-[16px]">11p40s</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#ecfdf5] border-[#059669] border-l-4 border-solid content-stretch flex items-center justify-between pl-[14px] pr-[10px] py-[10px] relative rounded-[6px] shrink-0 w-full" data-name="Link">
                      <div className="relative shrink-0" data-name="Container">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex isolate items-center overflow-clip relative rounded-[inherit] size-full">
                          <div className="content-stretch flex items-start relative shrink-0 size-[8px] z-[2]" data-name="Container">
                            <div className="absolute bg-[#34d399] inset-0 opacity-75 rounded-[9999px]" data-name="Background" />
                            <div className="bg-[#059669] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
                          </div>
                          <div className="content-stretch flex flex-col items-start pl-[10px] relative shrink-0 z-[1]" data-name="Margin">
                            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Container">
                              <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#064e3b] text-[12px] whitespace-nowrap">
                                <p className="leading-[16px]">{`Tên bài 3: Xử lý Optimistic UI & Streaming`}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#d1fae5] border border-[#6ee7b7] border-solid relative rounded-[4px] shrink-0" data-name="Background+Border">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[7px] py-[3px] relative size-full">
                          <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#065f46] text-[11px] whitespace-nowrap">
                            <p className="leading-[16px]">10p45s</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center justify-between p-[8px] relative rounded-[6px] shrink-0 w-full" data-name="Link">
                      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="Container">
                        <div className="h-[11.993px] relative shrink-0 w-[11.98px]" data-name="Container">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/a9a08.svg" />
                        </div>
                        <div className="content-stretch flex flex-col items-start pl-[10px] relative shrink-0" data-name="Margin">
                          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[12px] whitespace-nowrap">
                              <p className="leading-[16px]">Ôn tập: Kiểm tra kiến thức Unit 3</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#fef3c7] border border-[#fcd34d] border-solid content-stretch flex flex-col items-start px-[7px] py-[3px] relative rounded-[4px] shrink-0" data-name="Background+Border">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#92400e] text-[10px] whitespace-nowrap">
                          <p className="leading-[16px]">Quiz</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[rgba(241,245,249,0.7)] border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start opacity-60 p-px relative rounded-[8px] shrink-0 w-full" data-name="Overlay+Border">
                <div className="relative shrink-0 w-full" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[14px] py-[12px] relative size-full">
                    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                      <div className="bg-[#cbd5e1] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[24px]" data-name="Background">
                        <div className="h-[12px] relative shrink-0 w-[10.5px]" data-name="Container">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/233c9.svg" />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[12px] relative shrink-0" data-name="Margin">
                        <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                              <p className="leading-[16px]">{`Unit 4: Advanced Caching & Revalidation`}</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
                              <p className="leading-[16.5px]">Chưa mở</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[6px] relative shrink-0 w-[10.5px]" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/e869e.svg" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[rgba(241,245,249,0.7)] border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start opacity-60 p-px relative rounded-[8px] shrink-0 w-full" data-name="Overlay+Border">
                <div className="relative shrink-0 w-full" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[14px] py-[12px] relative size-full">
                    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                      <div className="bg-[#cbd5e1] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[24px]" data-name="Background">
                        <div className="h-[12px] relative shrink-0 w-[10.5px]" data-name="Container">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/233c9.svg" />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[12px] relative shrink-0" data-name="Margin">
                        <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Container">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                              <p className="leading-[16px]">{`Unit 5: Triển khai & Tối ưu hóa SEO Production`}</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                            <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[11px] whitespace-nowrap">
                              <p className="leading-[16.5px]">Chưa mở</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[6px] relative shrink-0 w-[10.5px]" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/e869e.svg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#f8fafc] border-[#e2e8f0] border-r border-solid col-[4/span_6] h-[1025.94px] justify-self-stretch overflow-auto relative row-1 shrink-0" data-name="Section">
          <div className="absolute bg-white border-[#e2e8f0] border-b border-solid content-stretch flex items-center justify-between left-0 pb-[15px] pt-[14px] px-[24px] right-0 top-0" data-name="Background+HorizontalBorder">
            <div className="relative shrink-0" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-start relative size-full">
                <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">Unit 3</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0" data-name="Margin">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">•</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0" data-name="Margin">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">Bài 3</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] whitespace-nowrap">
                    <p className="leading-[24px]">{`Xử lý Optimistic UI & Streaming với Next.js App Router`}</p>
                  </div>
                </div>
                <div className="content-stretch flex items-center pt-[6px] relative shrink-0 w-full" data-name="Container">
                  <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                    <div className="relative shrink-0 size-[12px]" data-name="Container">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/760c1.svg" />
                    </div>
                    <div className="content-stretch flex flex-col items-start pl-[6px] relative shrink-0" data-name="Margin">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] whitespace-nowrap">
                        <p className="leading-[16px]">10p45s</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[16px] relative shrink-0" data-name="Margin">
                    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                      <div className="h-[11.995px] relative shrink-0 w-[9px]" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/5bd60.svg" />
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[6px] relative shrink-0" data-name="Margin">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">6 phút đọc</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[16px] relative shrink-0" data-name="Margin">
                    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                      <div className="h-[12px] relative shrink-0 w-[9px]" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/ed296.svg" />
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[6px] relative shrink-0" data-name="Margin">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">Có sẵn tài liệu</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#059669] border border-[#059669] border-solid drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] relative rounded-[8px] shrink-0" data-name="Button">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[15px] pr-[23px] py-[9px] relative size-full">
                <div className="relative shrink-0" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
                      <p className="leading-[16px]">Tải video</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-[#f8fafc] content-stretch flex flex-col items-start left-0 p-[24px] right-0 top-[634.44px]" data-name="Background">
            <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Background+Border+Shadow">
              <div className="bg-[#f8fafc] border-[#e2e8f0] border-b border-solid relative shrink-0 w-full" data-name="Background+HorizontalBorder">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-auto pb-px px-[16px] relative rounded-[inherit] size-full">
                  {[
                    ['transcript', 'Bản ghi lời', '/assets/d7992.svg', 'h-[12px] w-[9px]'],
                    ['docs', 'Tài liệu (2)', '/assets/f432a.svg', 'h-[10.5px] w-[13.5px]'],
                    ['overview', 'Tổng quan', '/assets/0e91a.svg', 'size-[12px]'],
                    ['faq', 'Câu hỏi thường gặp', '/assets/8915f.svg', 'size-[12px]']
                  ].map(([id, label, icon, iconSize]) => {
                    const active = centerTab === id
                    return (
                      <div key={id} data-action="lesson-tab" role="button" tabIndex={0} aria-label={label} onClick={() => setCenterTab(id)} className={`${active ? 'bg-white border-[#059669]' : 'border-[rgba(0,0,0,0)]'} border-b-2 border-solid relative shrink-0`} data-name="Button">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pb-[14px] pt-[12px] px-[16px] relative size-full">
                          <div className={`${iconSize} relative shrink-0`} data-name="Container">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} />
                          </div>
                          <div className="relative shrink-0" data-name="Margin">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[8px] relative size-full">
                              <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
                                <div className={`[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 ${active ? 'text-[#047857]' : 'text-[#64748b]'} text-[12px] text-center whitespace-nowrap`}>
                                  <p className="leading-[16px]">{label}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="bg-white relative shrink-0 w-full" data-name="Background">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto p-[20px] relative rounded-[inherit] size-full">
                  {centerTab === 'transcript' && (
                    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
                      <div className="border-[#e2e8f0] border-b border-solid content-stretch flex items-center justify-between pb-[5px] relative shrink-0 w-full" data-name="HorizontalBorder">
                        <div className="relative shrink-0" data-name="Container">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] whitespace-nowrap">
                              <p className="leading-[16px]">Nội dung bài giảng đồng bộ theo thời gian thực</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-[#ecfdf5] border border-[#a7f3d0] border-solid relative rounded-[4px] shrink-0" data-name="Background+Border">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
                            <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#047857] text-[11px] whitespace-nowrap">
                              <p className="leading-[16.5px]">Auto-scroll on</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      {[
                        { sec: 0, stamp: '00:00', active: time < 45, lines: ['Chào mừng các bạn đến với bài học xử lý Optimistic UI trong React 19 và Next.js App Router. Trong bài này, chúng ta sẽ tối ưu hóa trải', 'nghiệm người dùng tức thì mà không cần chờ phản hồi mạng.'] },
                        { sec: 45, stamp: '00:45', active: time >= 45 && time < 85, lines: ['Chúng ta sẽ tìm hiểu cơ chế hook useOptimistic() và cách nó cập nhật giao diện người dùng tức thì trước khi server hoàn tất phản hồi.', 'Điều này giúp loại bỏ hoàn toàn độ trễ thị giác khi bấm nút gửi.'] },
                        { sec: 85, stamp: '01:25', active: time >= 85, lines: ['Xem xét ví dụ thực tế: khi gửi một bình luận trong ứng dụng e-learning này, phản hồi hiển thị ngay lập tức trong luồng bình luận với', 'trạng thái "đang xử lý".'] }
                      ].map(row => (
                        <div key={row.stamp} role="button" tabIndex={0} onClick={() => setTime(row.sec)} className={`${row.active ? 'bg-[rgba(236,253,245,0.6)] border-[#059669] border-l-4 pl-[16px] pr-[13px]' : 'bg-[rgba(248,250,252,0.6)] border-[#e2e8f0] p-[13px]'} border border-solid content-stretch flex items-start py-[13px] relative rounded-[8px] shrink-0 w-full cursor-pointer`} data-name="Overlay+Border">
                          <div className={`${row.active ? 'bg-[#059669] border-[#059669]' : 'bg-[#d1fae5] border-[#a7f3d0]'} border border-solid relative rounded-[4px] shrink-0`} data-name="Background+Border">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[11px] py-[5px] relative size-full">
                              <div className={`[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium'] font-medium justify-center leading-[0] relative shrink-0 ${row.active ? 'text-white' : 'text-[#047857]'} text-[12px] whitespace-nowrap`}>
                                <p className="leading-[16px]">{row.stamp}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative shrink-0" data-name="Margin">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[16px] relative size-full">
                              <div className={`[word-break:break-word] flex flex-col ${row.active ? "font-['Inter:Medium'] font-medium text-[#0f172a]" : "font-['Inter:Regular'] font-normal text-[#334155]"} justify-center leading-[0] not-italic relative shrink-0 text-[12px] whitespace-nowrap`}>
                                <p className="leading-[19.5px] mb-0">{row.lines[0]}</p>
                                <p className="leading-[19.5px]">{row.lines[1]}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {centerTab === 'docs' && (
                    <div className="flex flex-col gap-[12px] w-full text-[13px] text-[#334155]">
                      <p className="font-semibold text-[#0f172a]">Tài liệu đính kèm bài học (2 tệp)</p>
                      <div className="flex items-center justify-between p-[12px] rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc]">
                        <span>Slide bài giảng: React 19 Optimistic UI &amp; Server Actions (PDF · 2.4 MB)</span>
                        <span className="text-[#047857] font-semibold">Sẵn sàng tải</span>
                      </div>
                      <div className="flex items-center justify-between p-[12px] rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc]">
                        <span>Mã nguồn mẫu: CommentThread với useOptimistic &amp; rollback (ZIP · 180 KB)</span>
                        <span className="text-[#047857] font-semibold">Sẵn sàng tải</span>
                      </div>
                    </div>
                  )}
                  {centerTab === 'overview' && (
                    <div className="flex flex-col gap-[10px] w-full text-[13px] text-[#334155] leading-[20px]">
                      <p className="font-semibold text-[#0f172a]">Mục tiêu bài học: Xử lý Optimistic UI &amp; Streaming</p>
                      <p>• Hiểu cách hook <code className="text-[#047857]">useOptimistic()</code> quản lý state tạm thời trong React 19 khi chờ Server Action phản hồi.</p>
                      <p>• Phân biệt cơ chế cập nhật lạc quan (optimistic) và cơ chế tự động hoàn tác (rollback) khi xảy ra lỗi mạng.</p>
                      <p>• Áp dụng vào luồng bình luận thời gian thực trong dự án Next.js App Router.</p>
                    </div>
                  )}
                  {centerTab === 'faq' && (
                    <div className="flex flex-col gap-[10px] w-full text-[13px] text-[#334155] leading-[20px]">
                      <div className="p-[12px] rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc]">
                        <p className="font-semibold text-[#0f172a]">Khi Server Action bị lỗi, state tạm có tự xóa không?</p>
                        <p>Có. React tự đồng bộ lại về state gốc từ server ngay khi transition kết thúc mà không có cập nhật thành công.</p>
                      </div>
                      <div className="p-[12px] rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc]">
                        <p className="font-semibold text-[#0f172a]">Có cần dùng kèm useTransition không?</p>
                        <p>Nên bọc action trong transition hoặc dùng trực tiếp thuộc tính action của form để React theo dõi trạng thái pending.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div ref={playerRef} className="absolute aspect-video bg-[#020617] content-stretch flex flex-col items-start justify-end left-0 overflow-clip pt-[453.44px] right-0 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] top-[95px]" data-name="Background+Shadow">
            <div className="absolute bg-[#0c141f] content-stretch flex inset-0 items-center justify-center overflow-clip" data-name="Background">
              <div className="flex-[1_0_0] h-full min-w-px opacity-95 relative" style={{ backgroundImage: "linear-gradient(150.48822641729672deg, rgb(11, 19, 32) 0%, rgb(9, 24, 26) 50%, rgb(2, 6, 23) 100%)" }} data-name="Background">
                <div className="absolute content-stretch flex flex-col items-start left-[32px] right-[32px] top-[31px]" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
                    <p className="leading-[19.5px]">{`// WeEdu Interactive Lesson: Optimistic UI Hook Implementation`}</p>
                  </div>
                </div>
                <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] left-[32px] text-[#c084fc] text-[12px] top-[70.25px] whitespace-nowrap">
                  <p className="mb-0">
                    <span className="leading-[19.5px]">import</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">{` { useOptimistic, useTransition } `}</span>
                    <span className="leading-[19.5px]">from</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">{` `}</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[#fcd34d]">{`'react'`}</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">;</span>
                  </p>
                  <p>
                    <span className="leading-[19.5px]">import</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">{` { updateCommentAction } `}</span>
                    <span className="leading-[19.5px]">from</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">{` `}</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[#fcd34d]">{`'@/actions/comments'`}</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">;</span>
                  </p>
                </div>
                <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] left-[32px] text-[#60a5fa] text-[12px] top-[167.75px] whitespace-nowrap">
                  <p className="mb-0 whitespace-pre">
                    <span className="leading-[19.5px]">export default function</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">{` `}</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[#fde047]">CommentThread</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">{`({ initialComments }) {`}</span>
                  </p>
                  <p className="mb-0 whitespace-pre">
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">{`  `}</span>
                    <span className="leading-[19.5px]">const</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">{` [optimisticComments, addOptimisticComment] = `}</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[#fde047]">useOptimistic</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">(</span>
                  </p>
                  <p className="leading-[19.5px] mb-0 text-[rgba(52,211,153,0.9)] whitespace-pre">{`    initialComments,`}</p>
                  <p className="mb-0 whitespace-pre">
                    <span className="leading-[19.5px] text-[rgba(52,211,153,0.9)]">{`    (state, newComment) => [...state, { ...newComment, pending: `}</span>
                    <span className="leading-[19.5px] text-[#fb7185]">true</span>
                    <span className="[word-break:break-word] font-['JetBrains_Mono:Regular'] font-normal leading-[19.5px] text-[rgba(52,211,153,0.9)]">{` }]`}</span>
                  </p>
                  <p className="leading-[19.5px] mb-0 text-[rgba(52,211,153,0.9)] whitespace-pre">{`  );`}</p>
                  <p className="whitespace-pre">
                    <span className="leading-[19.5px] text-[rgba(52,211,153,0.9)]">{`  `}</span>
                    <span className="leading-[19.5px] text-[#94a3b8]">{`// ${playing ? 'Đang phát' : 'Tạm dừng'} bài giảng tại mốc thời lượng ${formatClock(time)}...`}</span>
                  </p>
                </div>
              </div>
              <div data-action="play" role="button" tabIndex={0} aria-label={playing ? 'Tạm dừng video' : 'Phát video'} onClick={() => setPlaying(p => !p)} className="absolute bg-[rgba(5,150,105,0.9)] border-2 border-[#6ee7b7] border-solid content-stretch flex items-center justify-center left-[439.5px] p-[2px] rounded-[9999px] size-[80px] top-[229.72px]" data-name="Button - Play video">
                <div className="absolute bg-[rgba(255,255,255,0)] left-[-2px] rounded-[9999px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[80px] top-[-2px]" data-name="Button - Play video:shadow" />
                {playing ? (
                  <span className="text-white font-bold text-[22px]">Ⅱ</span>
                ) : (
                  <div className="h-[21.024px] relative shrink-0 w-[22px]" data-name="Container">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/11ef4.svg" />
                  </div>
                )}
              </div>
            </div>
            <div className="absolute backdrop-blur-[12px] bg-[rgba(255,255,255,0.95)] border-2 border-[#10b981] border-solid content-stretch flex flex-col gap-[8px] items-start p-[18px] right-[16px] rounded-[12px] top-[16px] w-[320px]" data-name="Background+Border+OverlayBlur">
              <div className="absolute bg-[rgba(255,255,255,0)] bottom-[-2px] right-[-2px] rounded-[12px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] top-[-2px] w-[320px] pointer-events-none" data-name="Overlay+Shadow" />
              <div className="border-[#e2e8f0] border-b border-solid relative shrink-0 w-full" data-name="HorizontalBorder">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[9px] relative size-full">
                  <div className="relative shrink-0" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                      <div className="relative shrink-0 size-[12px]" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/918ea.svg" />
                      </div>
                      <div className="content-stretch flex flex-col items-start pl-[6px] relative shrink-0" data-name="Margin">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#065f46] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
                          <p className="leading-[16px]">CÂU HỎI TƯƠNG TÁC</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#fef3c7] border border-[#fcd34d] border-solid relative rounded-[4px] shrink-0" data-name="Background+Border">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
                      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#92400e] text-[10px] whitespace-nowrap">
                        <p className="leading-[15px]">Mốc 04:45</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-full">
                    <p className="leading-[19.5px] mb-0">Hàm nào trong React 19 cho phép hiển thị giá trị</p>
                    <p className="leading-[19.5px]">dự kiến trước khi Server Action hoàn tất?</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 w-full" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start pt-[4px] relative size-full">
                  {[
                    ['A', 'useTransition()'],
                    ['B', 'useOptimistic()'],
                    ['C', 'useDeferredValue()']
                  ].map(([letter, text]) => {
                    const picked = quizChoice === letter
                    return (
                      <div key={letter} data-action="quiz" role="button" tabIndex={0} aria-label={`${letter} ${text}`} onClick={() => setQuizChoice(letter)} className={`${picked ? 'bg-[#ecfdf5] border-[#10b981]' : 'bg-[#f8fafc] border-[#e2e8f0]'} border border-solid content-stretch flex items-center p-[9px] relative rounded-[4px] shrink-0 w-full`} data-name="Button">
                        <div className="h-[20px] relative shrink-0 w-[28px]" data-name="Margin">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[8px] relative size-full">
                            <div className={`${picked ? 'bg-[#059669]' : 'bg-[#e2e8f0]'} content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[20px]`} data-name="Background">
                              <div className={`[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 ${picked ? 'text-white' : 'text-[#334155]'} text-[11px] text-center whitespace-nowrap`}>
                                <p className="leading-[16px]">{letter}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0" data-name="Container">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                            <div className={`[word-break:break-word] flex flex-col ${picked ? "font-['Inter:Semi_Bold'] font-semibold text-[#022c22]" : "font-['Inter:Regular'] font-normal text-[#334155]"} justify-center leading-[0] not-italic relative shrink-0 text-[12px] whitespace-nowrap`}>
                              <p className="leading-[16px]">{text}</p>
                            </div>
                          </div>
                        </div>
                        {picked && letter === 'B' && (
                          <div className="flex-[1_0_0] min-w-[10.5px] relative" data-name="Margin">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end min-w-[inherit] relative size-full">
                              <div className="h-[7.5px] relative shrink-0 w-[10.5px]" data-name="Container">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/66f48.svg" />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-t content-stretch flex flex-col from-[#020617] gap-[8px] items-start pb-[12px] pt-[32px] px-[16px] relative shrink-0 to-[rgba(15,23,42,0)] via-1/2 via-[rgba(15,23,42,0.8)] w-full" data-name="Background">
              <div className="content-stretch flex h-[12px] items-center relative shrink-0 w-full" data-name="Container">
                <div className="bg-[#334155] content-stretch flex flex-[1_0_0] flex-col h-[6px] items-start justify-center min-w-px relative rounded-[9999px]" data-name="Background">
                  <div className="bg-[#10b981] flex-[1_0_0] min-h-px relative rounded-[9999px]" style={{ width: `${progressPct}%` }} data-name="Background">
                    <div className="-translate-y-1/2 absolute bg-white border-2 border-[#10b981] border-solid content-stretch flex flex-col items-end justify-center p-[2px] right-[-2px] rounded-[9999px] size-[18px] top-1/2" data-name="Background+Border">
                      <div className="bg-[rgba(255,255,255,0)] relative rounded-[9999px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] shrink-0 size-[14px]" data-name="Overlay+Shadow" />
                    </div>
                  </div>
                  <div className="absolute bg-[#bcb88a] inset-[0_84.68%_0_15%] rounded-[1px]" data-name="Background" />
                  <div className="absolute bg-[#bcb88a] inset-[0_75.68%_0_24%] rounded-[1px]" data-name="Background" />
                  <div className="absolute bg-[#facc15] inset-[0_55.18%_0_44.5%] rounded-[1px]" data-name="Background" />
                  <div className="absolute bg-[#bcb88a] inset-[0_29.68%_0_70%] rounded-[1px]" data-name="Background" />
                  <div className="absolute bg-[#facc15] inset-[0_11.68%_0_88%] rounded-[1px]" data-name="Background" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
                <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                  <div data-action="play" role="button" tabIndex={0} aria-label={playing ? 'Tạm dừng' : 'Phát'} onClick={() => setPlaying(p => !p)} className="h-[12.264px] relative shrink-0 w-[10.5px] flex items-center justify-center text-white text-[11px]" data-name="Button - Pause">
                    {playing ? <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/09a4e.svg" /> : '▶'}
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[14px] relative shrink-0" data-name="Button - Tua lại 10 giây:margin">
                    <div data-action="rewind" role="button" tabIndex={0} aria-label={"Tua lại 10 giây"} onClick={() => setTime(t => Math.max(0, t - 10))} className="h-[10.5px] relative shrink-0 w-[10.875px]" data-name="Button - Tua lại 10 giây">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/21317.svg" />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[14px] relative shrink-0" data-name="Button - Tua tới 10 giây:margin">
                    <div data-action="forward" role="button" tabIndex={0} aria-label={"Tua tới 10 giây"} onClick={() => setTime(t => Math.min(TOTAL_SECONDS, t + 10))} className="h-[10.5px] relative shrink-0 w-[10.875px]" data-name="Button - Tua tới 10 giây">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/05338.svg" />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[14px] relative shrink-0" data-name="Margin">
                    <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#34d399] text-[12px] tracking-[0.3px] whitespace-nowrap">
                      <p className="leading-[16px]">{formatClock(time)} / 10:45</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                  <div className="h-[10.741px] relative shrink-0 w-[15px]" data-name="Button - Âm lượng">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/130f4.svg" />
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[16px] relative shrink-0" data-name="Button:margin">
                    <button type="button" onClick={() => setSpeed(s => (s === 2 ? 1 : s + 0.5))} className="bg-[#1e293b] border border-[#475569] border-solid content-stretch flex flex-col items-center justify-center px-[9px] py-[3px] relative rounded-[4px] shrink-0" data-name="Button">
                      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#e2e8f0] text-[12px] text-center whitespace-nowrap">
                        <p className="leading-[16px]">{speed.toFixed(1)}x</p>
                      </div>
                    </button>
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[16px] relative shrink-0" data-name="Button - Cài đặt chất lượng:margin">
                    <div className="h-[12px] relative shrink-0 w-[11.304px]" data-name="Button - Cài đặt chất lượng">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/0e385.svg" />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start pl-[16px] relative shrink-0" data-name="Button - Toàn màn hình:margin">
                    <div data-action="fullscreen" role="button" tabIndex={0} aria-label={"Toàn màn hình"} onClick={toggleFullscreen} className="relative shrink-0 size-[10.5px]" data-name="Button - Toàn màn hình">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/f9bf7.svg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white col-[10/span_3] content-stretch flex flex-col h-[1025.94px] items-start justify-between justify-self-stretch overflow-auto relative row-1 self-start shrink-0" data-name="Aside">
          <div className="bg-[#f8fafc] border-[#e2e8f0] border-b border-solid content-stretch flex items-start pb-px relative shrink-0 w-full" data-name="Background+HorizontalBorder">
            {[
              ['notes', 'Ghi chú', 'pl-[57.91px] pr-[57.9px]'],
              ['questions', 'Câu hỏi (3)', 'pl-[48.23px] pr-[48.25px]'],
              ['discuss', 'Trao đổi', 'px-[56.47px]']
            ].map(([id, label, pad]) => {
              const active = sideTab === id
              return (
                <div key={id} data-action="lesson-tab" role="button" tabIndex={0} aria-label={label} onClick={() => setSideTab(id)} className={`${active ? 'bg-white border-[#059669]' : 'border-[rgba(0,0,0,0)]'} border-b-2 border-solid relative shrink-0`} data-name="Button">
                  <div className={`bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[14px] pt-[12px] ${pad} relative size-full`}>
                    <div className={`[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 ${active ? 'text-[#065f46]' : 'text-[#64748b]'} text-[12px] text-center whitespace-nowrap`}>
                      <p className="leading-[16px]">{label}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start overflow-auto pb-[24px] pt-[16px] px-[16px] relative shrink-0 w-full" data-name="Background">
            <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Container">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Heading 3">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] whitespace-nowrap">
                    <p className="leading-[16px]">Ghi chú của bạn</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                  <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                    <p className="leading-[16px]">Auto-sync @ {formatClock(time)}</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[11px] w-full">
                  <p className="leading-[16.5px]">Nơi bạn ghi chú các phần quan trọng trong video</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Margin">
              <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
                <div className="bg-[rgba(241,245,249,0.7)] border-[#e2e8f0] border-b border-solid relative shrink-0 w-full" data-name="Overlay+HorizontalBorder">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[7px] pt-[6px] px-[12px] relative size-full">
                    <div className="relative shrink-0" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                        <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[4px] shrink-0" data-name="Button">
                          <div className="[word-break:break-word] flex flex-col font-['Liberation_Serif:Bold'] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] text-center whitespace-nowrap">
                            <p className="leading-[16px]">B</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start pl-[10px] relative shrink-0" data-name="Button:margin">
                          <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[4px] shrink-0" data-name="Button">
                            <div className="[word-break:break-word] flex flex-col font-['Liberation_Serif:Italic'] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] text-center whitespace-nowrap">
                              <p className="leading-[16px]">I</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start pl-[10px] relative shrink-0" data-name="Button:margin">
                          <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[4px] shrink-0" data-name="Button">
                            <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[#475569] text-[12px] text-center whitespace-nowrap">
                              <p className="leading-[16px]">{`</>`}</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-start pl-[10px] relative shrink-0" data-name="Button:margin">
                          <div className="h-[22.5px] relative shrink-0 w-[20px]" data-name="Button">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/da17d.svg" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#ecfdf5] border border-[#6ee7b7] border-solid relative rounded-[4px] shrink-0" data-name="Button">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[9px] py-[3px] relative size-full">
                        <div className="relative shrink-0 size-[10px]" data-name="Container">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/a40c8.svg" />
                        </div>
                        <div className="relative shrink-0" data-name="Margin">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[4px] relative size-full">
                            <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
                              <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#047857] text-[11px] text-center whitespace-nowrap">
                                <p className="leading-[16px]">@ {formatClock(time)}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white relative shrink-0 w-full" data-name="Textarea">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto pb-[28px] pt-[12px] px-[12px] relative rounded-[inherit] size-full">
                    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-full whitespace-pre-wrap">
                        <p className="leading-[16px] mb-0">{`Lưu ý: useOptimistic nhận vào 2 tham số (state ban đầu, và hàm cập nhật `}</p>
                        <p className="leading-[16px]">dự kiến). Cần rollback nếu server reject.</p>
                      </div>
                    </div>
                  </div>
                <FieldControl field={"note"} label={"Lưu ý: useOptimistic nhận vào 2 tham số (state ban đầu, và hàm cập nhật dự kiến). Cần rollback nếu server reject."} hint={"Lưu ý: useOptimistic nhận vào 2 tham số (state ban đầu, và hàm cập nhật dự kiến). Cần rollback nếu server reject."} /></div>
                <div className="bg-[#f8fafc] border-[#e2e8f0] border-solid border-t relative shrink-0 w-full" data-name="Background+HorizontalBorder">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[8px] pt-[9px] px-[12px] relative size-full">
                    <div className="relative shrink-0" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                        <div className="h-[6.875px] relative shrink-0 w-[9.625px]" data-name="Container">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/d511e.svg" />
                        </div>
                        <div className="content-stretch flex flex-col items-start pl-[4px] relative shrink-0" data-name="Margin">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                            <p className="leading-[16px]">Đã lưu bản nháp</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div data-action="save-note" role="button" tabIndex={0} aria-label={"Đăng"} onClick={handleSaveNote} className="bg-[#059669] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] relative rounded-[4px] shrink-0" data-name="Button">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[16px] py-[6px] relative size-full">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
                          <p className="leading-[16px]">Đăng</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {sideTab === 'questions' && (
              <div className="flex flex-col gap-[10px] pt-[16px] w-full text-[12px] text-[#334155]">
                <p className="font-bold text-[#475569] uppercase tracking-[0.6px]">CÂU HỎI TRONG BÀI HỌC (3)</p>
                {[
                  ['01:20', 'Tại sao không dùng useState thay cho useOptimistic?'],
                  ['04:45', 'Hàm nào cho phép hiển thị giá trị dự kiến trước khi Server Action xong?'],
                  ['07:15', 'Làm sao xử lý lỗi khi optimistic update thất bại?']
                ].map(([stamp, q]) => (
                  <div key={stamp} className="p-[12px] rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc] flex flex-col gap-[6px]">
                    <span className="text-[#047857] font-['JetBrains_Mono:Medium'] text-[11px]">Mốc {stamp}</span>
                    <p className="font-medium text-[#0f172a]">{q}</p>
                  </div>
                ))}
              </div>
            )}
            {sideTab !== 'questions' && (
              <>
                <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Margin">
                  <div className="content-stretch flex flex-col gap-[12px] items-start pt-[8px] relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
                          <p className="leading-[16px]">GHI CHÚ ĐÃ LƯU - {notes.length}</p>
                        </div>
                      </div>
                      <div className="h-[10.5px] relative shrink-0 w-[13.315px]" data-name="Container">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/238de.svg" />
                      </div>
                    </div>
                    {notes.map(n => (
                      <div key={n.id} className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[6px] items-start p-[13px] relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
                        <div className="relative shrink-0 w-full" data-name="Container">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                            <button type="button" onClick={() => setTime(n.seconds)} className="bg-[#d1fae5] border border-[#a7f3d0] border-solid content-stretch flex gap-[4px] items-center px-[9px] py-[3px] relative rounded-[4px] shrink-0" data-name="Background+Border">
                              <div className="h-[7.884px] relative shrink-0 w-[6.75px]" data-name="Container">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/4bf8c.svg" />
                              </div>
                              <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#047857] text-[11px] whitespace-nowrap">
                                <p className="leading-[16.5px]">{n.stamp}</p>
                              </div>
                            </button>
                            <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
                              <button type="button" aria-label="Xóa ghi chú" onClick={() => setNotes(prev => prev.filter(x => x.id !== n.id))} className="h-[20px] relative shrink-0 w-[10.5px]" data-name="Button - Xóa ghi chú">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/64c98.svg" />
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 w-full" data-name="Container">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                            <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[18px] not-italic relative shrink-0 text-[#334155] text-[12px] w-full">
                              <p>{n.text}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Margin">
                  <div className="border-[#e2e8f0] border-solid border-t content-stretch flex flex-col gap-[8px] items-start pt-[17px] relative shrink-0 w-full" data-name="HorizontalBorder">
                    <div className="relative shrink-0 w-full" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
                            <p className="leading-[16px]">TRAO ĐỔI CỘNG ĐỒNG GẦN ĐÂY</p>
                          </div>
                        </div>
                        <div className="bg-[#ecfdf5] border border-[#a7f3d0] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative rounded-[4px] shrink-0" data-name="Background+Border">
                          <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[10px] tracking-[0.6px] uppercase whitespace-nowrap">
                            <p className="leading-[16px]">TRỰC TUYẾN (14)</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {comments.map(c => (
                      <div key={c.id} className="bg-[#f8fafc] border border-[#e2e8f0] border-solid relative rounded-[8px] shrink-0 w-full" data-name="Background+Border">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[6px] items-start p-[11px] relative size-full">
                          <div className="relative shrink-0 w-full" data-name="Container">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                              <div className="bg-[#059669] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[20px]" data-name="Background">
                                <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap">
                                  <p className="leading-[16px]">{c.initial}</p>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0" data-name="Margin">
                                <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[12px] whitespace-nowrap">
                                  <p className="leading-[16px]">{c.author}</p>
                                </div>
                              </div>
                              <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0" data-name="Margin">
                                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] whitespace-nowrap">
                                  <p className="leading-[16px]">{c.ago}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="relative shrink-0 w-full" data-name="Container">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                              <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[16px] not-italic relative shrink-0 text-[#334155] text-[11px] w-full">
                                <p>{c.text}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative shrink-0 w-full" data-name="Container">
                            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[4px] relative size-full">
                              <button type="button" onClick={() => setComments(prev => prev.map(x => x.id === c.id ? { ...x, likes: x.likes + 1 } : x))} className="content-stretch flex items-center relative shrink-0" data-name="Button">
                                <div className="h-[9.623px] relative shrink-0 w-[11px]" data-name="Container">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/445d2.svg" />
                                </div>
                                <div className="content-stretch flex flex-col items-start pl-[4px] relative shrink-0" data-name="Margin">
                                  <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[11px] text-center whitespace-nowrap">
                                    <p className="leading-[16px]">{c.likes}</p>
                                  </div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="bg-[#f8fafc] border-[#e2e8f0] border-solid border-t content-stretch flex flex-col items-start pb-[12px] pt-[13px] px-[12px] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
            <div className="relative shrink-0 w-full" data-name="Container">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                <div className="bg-white border border-[#cbd5e1] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-[8px] pt-[7px] px-[13px] relative rounded-[8px]" data-name="Input">
                  <div className="relative shrink-0 w-full" data-name="Container">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
                        <p className="leading-[normal]">{`Thảo luận cùng giảng viên & học viên...`}</p>
                      </div>
                    </div>
                  </div>
                <FieldControl field={"discussion"} label={"Thảo luận cùng giảng viên & học viên..."} hint={"Thảo luận cùng giảng viên & học viên..."} /></div>
                <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0" data-name="Button:margin">
                  <div data-action="send-comment" role="button" tabIndex={0} aria-label={"Gửi"} onClick={handleSendComment} className="bg-[#059669] border border-[#059669] border-solid content-stretch flex flex-col items-center justify-center px-[13px] py-[7px] relative rounded-[8px] shrink-0" data-name="Button">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
                      <p className="leading-[16px]">Gửi</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
