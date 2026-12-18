import { cover } from '../Shop'
import { useContext } from 'react'
import { State, LiveText, OrderRows } from '../controls.jsx'
import { LightHeader } from '../SiteChrome'
import Footer from './Footer.jsx'

export default function Confirmation() {
  const { confirmationId } = useContext(State)
  return (
    <div className="bg-[#f8faf8] content-stretch flex flex-col items-start relative size-full" data-name="Xác nhận đơn hàng">
      <LightHeader />
      <div className="content-stretch flex flex-col gap-[32px] items-center overflow-clip px-[120px] py-[48px] relative shrink-0 w-full" data-name="Content">
        <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-name="Breadcrumb row">
          <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-name="Breadcrumb">
            <p data-action="home" role="button" tabIndex={0} aria-label={"Trang chủ"} className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b]">
              Trang chủ
            </p>
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#94a3b8]">
              /
            </p>
            <p data-action="cart" role="button" tabIndex={0} aria-label={"Giỏ hàng"} className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b]">
              Giỏ hàng
            </p>
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#94a3b8]">
              /
            </p>
            <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#0f172a]">
              Xác nhận
            </p>
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Stepper">
          <div data-action="cart" role="button" tabIndex={0} aria-label={"Giỏ hàng"} className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0" data-name="Step 1 - Giỏ hàng (done)">
            <div className="bg-[#047857] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Step circle">
              <div className="relative shrink-0 size-[22px]" data-name="icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/b1c27.svg" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
              Giỏ hàng
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip relative shrink-0 w-[90px]" data-name="Connector">
            <div className="bg-[#047857] h-[2px] relative shrink-0 w-full" data-name="Rectangle" />
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0" data-name="Step 2 - Thanh toán (done)">
            <div className="bg-[#047857] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Step circle">
              <div className="relative shrink-0 size-[22px]" data-name="icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/b1c27.svg" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
              Thanh toán
            </p>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip relative shrink-0 w-[90px]" data-name="Connector">
            <div className="bg-[#047857] h-[2px] relative shrink-0 w-full" data-name="Rectangle" />
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0" data-name="Step 3 - Xác nhận (done)">
            <div className="bg-[#047857] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Step circle">
              <div className="relative shrink-0 size-[22px]" data-name="icon/check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/b1c27.svg" />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
              Xác nhận
            </p>
          </div>
        </div>
        <div className="bg-[#047857] content-stretch flex items-center justify-center overflow-clip relative rounded-[52px] shrink-0 size-[104px]" data-name="Success check">
          <div className="relative shrink-0 size-[60px]" data-name="icon/check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/df134.svg" />
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="Message">
          <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[40px]">
            Thanh toán thành công!
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b] text-[18px]">
            Hóa đơn đã gửi tới email của bạn
          </p>
        </div>
        <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip px-[32px] py-[28px] relative rounded-[20px] shrink-0 w-[760px]" data-name="Chi tiết đơn hàng">
          <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-name="Frame">
            <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[20px]">
              Chi tiết đơn hàng
            </p>
            <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#64748b] text-[15px]">
              {confirmationId && '#'+confirmationId}
            </p>
          </div>
          <OrderRows>{item => (<div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-name="Item - Python từ cơ bản">
            <img alt="" className="relative rounded-[12px] shrink-0 size-[56px]" style={{objectFit:"cover"}} src={cover(item.name)} />
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[normal] min-w-px not-italic relative text-[#0f172a] text-[16px]">{item.name}</p>
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#014421] text-[16px] whitespace-nowrap">{item.formattedPrice}</p>
          </div>)}</OrderRows>
          
          
          <div className="bg-[#e2e8f0] h-px relative shrink-0 w-full" data-name="Divider" />
          <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] not-italic overflow-clip relative shrink-0 text-[#0f172a] w-full whitespace-nowrap" data-name="Frame">
            <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[18px]">
              Đã thanh toán
            </p>
            <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[30px]"><LiveText slot="total" /></p>
          </div>
        </div>
        <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-[760px]" data-name="Actions">
          <div data-action="orders" role="button" tabIndex={0} aria-label={"Xem lịch sử đơn hàng"} className="border border-[#e2e8f0] border-solid content-stretch flex flex-[1_0_0] h-[56px] items-center justify-center min-w-px overflow-clip relative rounded-[12px]" data-name="Button - Xem lịch sử đơn hàng">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#014421] text-[17px] whitespace-nowrap">
              Xem lịch sử đơn hàng
            </p>
          </div>
          <div data-action="dashboard" role="button" tabIndex={0} aria-label={"Bắt đầu học ngay"} className="bg-[#014421] content-stretch flex flex-[1_0_0] h-[56px] items-center justify-center min-w-px overflow-clip relative rounded-[12px]" data-name="Button - Bắt đầu học ngay">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[17px] text-white whitespace-nowrap">
              Bắt đầu học ngay
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
