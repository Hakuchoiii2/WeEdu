import Profile from './Profile.jsx'

export default function Tour1() {
  return (
    <div className="relative size-full" data-name="Hướng dẫn 1/3">
      <Profile />
      <div className="absolute h-[1757.25px] left-0 top-0 w-[1920px]" data-name="Onboarding overlay">
        <div className="absolute h-[1757.25px] left-0 top-0 w-[1920px]" data-name="Dim (spotlight cut-out)">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/575bd.svg" />
        </div>
        <div className="absolute border-3 border-[#4ade80] border-solid h-[56px] left-[902.14px] rounded-[12px] top-[60px] w-[492px]" data-name="Spotlight ring" />
        <div className="absolute bg-[#014421] content-stretch flex flex-col gap-[10px] items-start left-[908.14px] overflow-clip px-[22px] py-[20px] rounded-[16px] shadow-[0px_10px_28px_0px_rgba(0,0,0,0.35)] top-[138px] w-[360px]" data-name="Dialog - Bước 1/3">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#9fbfaa] text-[13px] whitespace-nowrap">
            Bước 1/3
          </p>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap">
            Tìm khóa học nhanh
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] min-w-full not-italic relative shrink-0 text-[#cfe3d6] text-[15px] w-[min-content]">
            Gõ từ để tìm khóa học hoặc giảng viên.
          </p>
          <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-name="Frame">
            <div data-action="profile" role="button" tabIndex={0} aria-label="Bỏ qua" className="border border-solid border-white content-stretch flex h-[42px] items-center justify-center overflow-clip relative rounded-[10px] shrink-0 w-[100px]" data-name="Button - Bỏ qua">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap">
                Bỏ qua
              </p>
            </div>
            <div data-action="next-tour" role="button" tabIndex={0} aria-label="Tiếp tục" className="bg-white content-stretch flex h-[42px] items-center justify-center overflow-clip relative rounded-[10px] shrink-0 w-[120px]" data-name="Button - Tiếp tục">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#014421] text-[15px] whitespace-nowrap">
                Tiếp tục
              </p>
            </div>
          </div>
        </div>
        <div className="absolute h-[12px] left-[948.14px] top-[126px] w-[24px]" data-name="Dialog arrow">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/b4f87.svg" />
        </div>
      </div>
    </div>
  )
}
