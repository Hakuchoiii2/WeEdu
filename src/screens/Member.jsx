import MemberWelcome from '../MemberWelcome'
import {Discount,TitleCover} from '../CoursePresentation'
import {useHomeReveal} from '../HomeMotion'
export default function Member() {
  const revealRoot=useHomeReveal()
  return (
    <div className="bg-[#f8faf8] content-stretch flex flex-col items-center relative size-full" data-name="[LIGHT] Trang chủ khi đã đăng nhập">
      <div ref={revealRoot} className="content-stretch flex flex-col gap-[40px] items-start pb-[96px] pt-[48px] px-[120px] relative shrink-0 w-[1920px]" data-name="Main - MAIN BODY CONTENT CONTAINER: 1920px width, 120px side padding, 12-column grid system">
        <MemberWelcome/>
        <div className="bg-white border border-[#e2e8f0] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[24px] items-start p-[33px] relative rounded-[16px] shrink-0 w-full" data-name="Section - 3. WEEKLY LEARNING PROGRESS ('Tiến độ học tập tuần này')">
          <div className="border-[#e2e8f0] border-b border-solid relative shrink-0 w-full" data-name="Dashboard Header">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[17px] relative size-full">
              <div className="relative shrink-0" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 2">
                    <div className="bg-[#10b981] relative rounded-[9999px] shrink-0 size-[10px]" data-name="Background" />
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap">
                      <p className="leading-[28px]">Tiến độ học tập tuần này</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                      <p>
                        <span className="leading-[16px]">{`Tổng thời gian tích lũy tuần này: `}</span>
                        <span className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[16px] not-italic text-[#0f172a]">4 giờ 15 phút</span>
                        <span className="leading-[16px]">{` / Mục tiêu: `}</span>
                        <span className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[16px] not-italic text-[#047857]">3 giờ 30 phút</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0" data-name="Target legend & Status badge">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24.01px] items-center relative size-full">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
                    <div className="border-[#94a3b8] border-dashed border-t-2 h-[2px] relative shrink-0 w-[20px]" data-name="Horizontal Divider" />
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                        <p className="leading-[16px]">Mục tiêu: 30p/ngày</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#ecfdf5] border border-[#a7f3d0] border-solid content-stretch flex gap-[6px] items-center px-[13px] py-[5px] relative rounded-[8px] shrink-0" data-name="Background+Border">
                    <div className="bg-[#10b981] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#065f46] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">Vượt 121% chỉ tiêu</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative shrink-0 w-full" data-name="Minimalist Vertical Bar Chart">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[16px] pt-[32px] px-[32px] relative size-full">
              <div className="absolute border-[#cbd5e1] border-b-2 border-dashed h-[10.5px] left-[32px] right-[32px] top-[100px]" data-name="Dashed Target Line at 30 min">
                <div className="absolute bg-[#f8fafc] border border-[#e2e8f0] border-solid bottom-0 content-stretch flex flex-col items-start px-[9px] py-px right-0 rounded-[4px] top-[-10.5px]" data-name="Background+Border">
                  <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[11px] whitespace-nowrap">
                    <p className="leading-[16.5px]">Mục tiêu: 30p/ngày</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[48px] h-[180px] items-start justify-center relative shrink-0 w-full" data-name="Bar Columns Container">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[201px] items-center justify-end min-w-px relative" data-name="T2: 35 min (Above target)">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">35p</p>
                    </div>
                  </div>
                  <div className="bg-[#e2e8f0] h-[105px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-[48px]" data-name="Background" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">T2</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[201px] items-center justify-end min-w-px relative" data-name="T3: 40 min">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">40p</p>
                    </div>
                  </div>
                  <div className="bg-[#e2e8f0] h-[120px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-[48px]" data-name="Background" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">T3</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[201px] items-center justify-end min-w-px relative" data-name="T4: 25 min (Below target)">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">25p</p>
                    </div>
                  </div>
                  <div className="bg-[rgba(226,232,240,0.7)] h-[75px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-[48px]" data-name="Overlay" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">T4</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[201px] items-center justify-end min-w-px relative" data-name="T5: 50 min">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">50p</p>
                    </div>
                  </div>
                  <div className="bg-[#e2e8f0] h-[145px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-[48px]" data-name="Background" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">T5</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[201px] items-center justify-end min-w-px relative" data-name="T6: Today - 45 min (Active highlight)">
                  <div className="bg-[#ecfdf5] border border-[#a7f3d0] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex gap-[4px] items-center px-[9px] py-[3px] relative rounded-[4px] shrink-0" data-name="Background+Border+Shadow">
                    <div className="bg-[#10b981] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#065f46] text-[11px] tracking-[0.275px] whitespace-nowrap">
                      <p className="leading-[16.5px]">Hôm nay 45p</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-t from-[#047857] h-[135px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 to-[#10b981] w-[48px]" data-name="Gradient+Shadow" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">T6</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[201px] items-center justify-end min-w-px opacity-40 relative" data-name="T7: 0 min (Upcoming)">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">-</p>
                    </div>
                  </div>
                  <div className="bg-[#f1f5f9] border-[#cbd5e1] border-dashed border-t-2 h-[8px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-[48px]" data-name="Background+HorizontalBorder" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">T7</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] h-[201px] items-center justify-end min-w-px opacity-40 relative" data-name="CN: 0 min (Upcoming)">
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">-</p>
                    </div>
                  </div>
                  <div className="bg-[#f1f5f9] border-[#cbd5e1] border-dashed border-t-2 h-[8px] relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-[48px]" data-name="Background+HorizontalBorder" />
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Medium'] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">
                      <p className="leading-[16px]">CN</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Section - 4. RECOMMENDED COURSES ('Gợi ý dành cho bạn')">
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Container">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 2">
                <div className="bg-[#10b981] relative rounded-[9999px] shrink-0 size-[10px]" data-name="Background" />
                <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap">
                  <p className="leading-[28px]">Gợi ý dành cho bạn</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
                <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] whitespace-nowrap">
                  <p className="leading-[16px]">Dựa trên thói quen học và các kỹ năng bạn quan tâm gần đây</p>
                </div>
              </div>
            </div>
            <div data-action="catalog" role="button" tabIndex={0} aria-label={"Xem thêm"} className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="Link">
              <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[14px] whitespace-nowrap">
                <p className="leading-[20px]">Xem thêm</p>
              </div>
              <div className="h-[3.75px] relative shrink-0 w-[9.469px]" data-name="Container">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/55a47.svg" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-start justify-center relative shrink-0 w-full" data-name="4-Column Course Card Grid">
            <div data-action="detail" role="button" tabIndex={0} aria-label={"Card 1"} className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-[1_0_0] flex-col isolate items-start min-w-px overflow-clip p-px relative rounded-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" data-name="Card 1">
              <TitleCover variant="lagoon" tag="Bán chạy" title="Fullstack Web Development" meta="36 bài · 24h" subtitle="Học qua thực hành" />
              <div className="relative shrink-0 w-full z-[1]" data-name="Body Content">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[5.5px] items-start pt-[5.5px] relative shrink-0 w-full" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[11px] tracking-[0.55px] uppercase whitespace-nowrap">
                      <p className="leading-[16.5px]">LẬP TRÌNH FRONTEND</p>
                    </div>
                    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Heading 3">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-full">
                        <p className="leading-[24px] mb-0">{`Fullstack Web Dev: Next.js 15, TypeScript &`}</p>
                        <p className="leading-[24px]">Tailwind CSS</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[2.5px] relative shrink-0 w-full" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] w-full">
                        <p className="leading-[16px]">GV: ThS. Lê Quang Huy</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">4.9</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['FreeSans:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#f59e0b] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">★★★★★</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                          <p className="leading-[16px]">(1,420)</p>
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e2e8f0] border-solid border-t content-stretch flex items-center justify-between pt-[13px] relative shrink-0 w-full" data-name="HorizontalBorder">
                      <div className="relative shrink-0" data-name="Paragraph">
                        <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-baseline leading-[0] not-italic relative size-full whitespace-nowrap">
                          <div className="flex flex-col font-['Inter:Bold'] font-bold justify-center relative shrink-0 text-[#047857] text-[18px]">
                            <p className="leading-[28px]">499.000đ</p>
                          </div>
                          <div className="flex flex-col font-['Inter:Regular'] font-normal justify-center relative shrink-0 text-[#94a3b8] text-[12px]">
                            <span className="old-price-pair"><span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[16px] line-through">899.000đ</span><Discount price={499000} list={899000}/></span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#f1f5f9] border border-[#e2e8f0] border-solid relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
                          <div className="relative shrink-0 size-[16px]" data-name="SVG">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/30653.svg" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-action="detail" role="button" tabIndex={0} aria-label={"Card 2"} className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-[1_0_0] flex-col isolate items-start min-w-px overflow-clip p-px relative rounded-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" data-name="Card 2">
              <TitleCover variant="berry" tag="Khuyên học" title="Prompt Engineering" meta="28 bài · 18h" subtitle="Học qua thực hành" />
              <div className="relative shrink-0 w-full z-[1]" data-name="Body Content">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[5.5px] items-start pt-[5.5px] relative shrink-0 w-full" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[11px] tracking-[0.55px] uppercase whitespace-nowrap">
                      <p className="leading-[16.5px]">TRÍ TUỆ NHÂN TẠO</p>
                    </div>
                    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Heading 3">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-full">
                        <p className="leading-[24px] mb-0">{`Prompt Engineering & Tích hợp LLM API cho`}</p>
                        <p className="leading-[24px]">Developers</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[2.5px] relative shrink-0 w-full" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] w-full">
                        <p className="leading-[16px]">GV: TS. Nguyễn Thanh Tuấn</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">4.9</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['FreeSans:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#f59e0b] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">★★★★★</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                          <p className="leading-[16px]">(850)</p>
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e2e8f0] border-solid border-t content-stretch flex items-center justify-between pt-[13px] relative shrink-0 w-full" data-name="HorizontalBorder">
                      <div className="relative shrink-0" data-name="Paragraph">
                        <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-baseline leading-[0] not-italic relative size-full whitespace-nowrap">
                          <div className="flex flex-col font-['Inter:Bold'] font-bold justify-center relative shrink-0 text-[#047857] text-[18px]">
                            <p className="leading-[28px]">599.000đ</p>
                          </div>
                          <div className="flex flex-col font-['Inter:Regular'] font-normal justify-center relative shrink-0 text-[#94a3b8] text-[12px]">
                            <span className="old-price-pair"><span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[16px] line-through">999.000đ</span><Discount price={599000} list={999000}/></span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#f1f5f9] border border-[#e2e8f0] border-solid relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
                          <div className="relative shrink-0 size-[16px]" data-name="SVG">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/30653.svg" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-action="detail" role="button" tabIndex={0} aria-label={"Card 3"} className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-[1_0_0] flex-col isolate items-start min-w-px overflow-clip p-px relative rounded-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" data-name="Card 3">
              <TitleCover variant="orbit" tag="Nâng cao" title="Design System" meta="42 bài · 30h" subtitle="Học qua thực hành" />
              <div className="relative shrink-0 w-full z-[1]" data-name="Body Content">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[5.5px] items-start pt-[5.5px] relative shrink-0 w-full" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[11px] tracking-[0.55px] uppercase whitespace-nowrap">
                      <p className="leading-[16.5px]">UI/UX DESIGN</p>
                    </div>
                    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Heading 3">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-full">
                        <p className="leading-[24px] mb-0">Xây dựng Design System quy mô doanh</p>
                        <p className="leading-[24px]">nghiệp với Token</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[2.5px] relative shrink-0 w-full" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] w-full">
                        <p className="leading-[16px]">GV: Trần Thu Hà (Senior Product Designer)</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">4.8</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['FreeSans:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#f59e0b] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">★★★★★</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                          <p className="leading-[16px]">(620)</p>
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e2e8f0] border-solid border-t content-stretch flex items-center justify-between pt-[13px] relative shrink-0 w-full" data-name="HorizontalBorder">
                      <div className="relative shrink-0" data-name="Paragraph">
                        <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-baseline leading-[0] not-italic relative size-full whitespace-nowrap">
                          <div className="flex flex-col font-['Inter:Bold'] font-bold justify-center relative shrink-0 text-[#047857] text-[18px]">
                            <p className="leading-[28px]">449.000đ</p>
                          </div>
                          <div className="flex flex-col font-['Inter:Regular'] font-normal justify-center relative shrink-0 text-[#94a3b8] text-[12px]">
                            <span className="old-price-pair"><span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[16px] line-through">799.000đ</span><Discount price={449000} list={799000}/></span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#f1f5f9] border border-[#e2e8f0] border-solid relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
                          <div className="relative shrink-0 size-[16px]" data-name="SVG">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/30653.svg" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-action="detail" role="button" tabIndex={0} aria-label={"Card 4"} className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-[1_0_0] flex-col isolate items-start min-w-px overflow-clip p-px relative rounded-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" data-name="Card 4">
              <TitleCover variant="solar" tag="Thực hành" title="Git & GitHub" meta="18 bài · 10h" subtitle="Học qua thực hành" />
              <div className="relative shrink-0 w-full z-[1]" data-name="Body Content">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[5.5px] items-start pt-[5.5px] relative shrink-0 w-full" data-name="Container">
                    <div className="[word-break:break-word] flex flex-col font-['Inter:Semi_Bold'] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[11px] tracking-[0.55px] uppercase whitespace-nowrap">
                      <p className="leading-[16.5px]">KỸ NĂNG CÔNG NGHỆ</p>
                    </div>
                    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Heading 3">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-full">
                        <p className="leading-[24px] mb-0">{`Git, GitHub & Quy trình làm việc nhóm chuẩn`}</p>
                        <p className="leading-[24px]">Agile/Scrum</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col items-start pt-[2.5px] relative shrink-0 w-full" data-name="Container">
                      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] w-full">
                        <p className="leading-[16px]">GV: Đỗ Minh Anh</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
                    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full" data-name="Container">
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Bold'] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">4.9</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['FreeSans:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#f59e0b] text-[12px] whitespace-nowrap">
                          <p className="leading-[16px]">★★★★★</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
                        <div className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[11px] whitespace-nowrap">
                          <p className="leading-[16px]">(3,420)</p>
                        </div>
                      </div>
                    </div>
                    <div className="border-[#e2e8f0] border-solid border-t content-stretch flex items-center justify-between pt-[13px] relative shrink-0 w-full" data-name="HorizontalBorder">
                      <div className="relative shrink-0" data-name="Paragraph">
                        <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-baseline leading-[0] not-italic relative size-full whitespace-nowrap">
                          <div className="flex flex-col font-['Inter:Bold'] font-bold justify-center relative shrink-0 text-[#047857] text-[18px]">
                            <p className="leading-[28px]">299.000đ</p>
                          </div>
                          <div className="flex flex-col font-['Inter:Regular'] font-normal justify-center relative shrink-0 text-[#64748b] text-[12px]">
                            <p className="leading-[16px]">Học trọn đời</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#f1f5f9] border border-[#e2e8f0] border-solid relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
                          <div className="relative shrink-0 size-[16px]" data-name="SVG">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/30653.svg" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
