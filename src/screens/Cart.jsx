import {Discount} from "../CoursePresentation"
import {Breakdown} from '../Pricing'
import {money} from '../controls'
import {Suggestions, cover} from '../Shop'
import { LiveText, OrderRows } from '../controls.jsx'
import { LightHeader } from '../SiteChrome'
import Footer from './Footer.jsx'

export default function Cart() {
  return (
    <div className="bg-[#f8faf8] content-stretch flex flex-col items-start relative size-full" data-name="Giỏ hàng">
      <LightHeader />
      <div className="content-stretch flex flex-col gap-[36px] items-start overflow-clip px-[120px] py-[40px] relative shrink-0 w-full" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-name="Breadcrumb">
          <p data-action="home" role="button" tabIndex={0} aria-label={"Trang chủ"} className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b]">
            Trang chủ
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#94a3b8]">
            /
          </p>
          <p data-action="cart" role="button" tabIndex={0} aria-label={"Giỏ hàng"} className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#0f172a]">
            Giỏ hàng
          </p>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[20px] items-end leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="Page title">
          <p data-action="cart" role="button" tabIndex={0} aria-label={"Giỏ hàng"} className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[36px]">
            Giỏ hàng
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b] text-[16px]"><LiveText slot="cart-caption" /></p>
        </div>
        <div className="content-stretch flex gap-[32px] items-start overflow-clip relative shrink-0 w-full" data-name="Cart + Summary">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-name="Cart Items">
            <OrderRows>{item => (<div data-action="toggle-select" role="checkbox" aria-checked={item.selected} tabIndex={0} aria-label={"Chọn khóa học để thanh toán"} className={`border border-solid content-stretch flex gap-[20px] items-center overflow-clip p-[20px] relative rounded-[16px] shrink-0 w-full cursor-pointer transition-colors ${item.selected ? 'border-[#047857]/40 bg-[#ecfdf5]/50' : 'bg-white border-[#e2e8f0] opacity-65'}`} data-name="Cart Item - Python từ cơ bản">
              <div className={`border border-solid flex items-center justify-center rounded-[6px] shrink-0 size-[20px] transition-colors ${item.selected ? 'bg-[#047857] border-[#047857]' : 'bg-white border-[#cbd5e1]'}`} data-name="Select Course">
                {item.selected && <div className="relative shrink-0 size-[12px]" data-name="icon/check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/1892d.svg" />
                </div>}
              </div>
              <img alt="" className="h-[120px] relative rounded-[12px] shrink-0 w-[200px]" style={{objectFit:"cover"}} src={cover(item.name)} />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-name="Info">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#047857] text-[12px] whitespace-nowrap">{item.category}</p>
                <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap">{item.name}</p>
                <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#64748b] text-[14px] w-[min-content]">{item.description}</p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#94a3b8] text-[12px] whitespace-nowrap">{item.instructor || 'Giảng viên WeEdu'} • {item.lessons || '24 bài học'} • {item.duration || '6 giờ 30 phút'}</p>
              </div>
              <div className="content-stretch flex flex-col items-end justify-between overflow-clip relative self-stretch shrink-0" data-name="Price + Remove">
                <button type="button" data-action="remove" aria-label={"Xóa khóa học khỏi giỏ hàng"} className="flex items-center gap-[4px] px-[10px] py-[6px] rounded-[8px] border border-[#e5484d] bg-[#e5484d] text-white text-[12px] font-medium cursor-pointer transition-colors hover:bg-[#dc2626] hover:border-[#dc2626]" data-name="Remove">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                  <span>Xóa</span>
                </button>
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#014421] text-[24px] whitespace-nowrap"><del className="list-price">{money(item.list)}</del><Discount {...item}/> {item.formattedPrice}</p>
              </div>
            </div>)}</OrderRows><aside className="order-tip"><b>Sau khi đăng ký</b><p>Mở “Khóa học của tôi” để tiếp tục học và theo dõi tiến độ từng bài.</p></aside>
            
            
          </div>
          <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[28px] sticky top-[24px] rounded-[20px] shrink-0 w-[520px]" data-name="Order Summary">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap">
              Đơn hàng
            </p>
            <Breakdown />
            <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] not-italic overflow-clip relative shrink-0 text-[#0f172a] w-full whitespace-nowrap" data-name="Row - Tổng cộng">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[15px]">
                Tổng cộng
              </p>
              <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[32px]"><LiveText slot="total" /></p>
            </div>
            <div data-action="checkout" role="button" tabIndex={0} aria-label={"Thanh toán"} className="bg-[#014421] content-stretch flex h-[56px] items-center justify-center overflow-clip relative rounded-[12px] shrink-0 w-full" data-name="Button - Thanh toán">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[17px] text-white whitespace-nowrap"><LiveText slot="pay-label" /></p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-name="Có thể bạn quan tâm">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[24px] whitespace-nowrap">
            Có thể bạn quan tâm
          </p>
          <Suggestions />
        </div>
      </div>
      <Footer />
    </div>
  );
}
