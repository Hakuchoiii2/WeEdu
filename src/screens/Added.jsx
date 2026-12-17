import {Discount} from "../CoursePresentation"
import {Breakdown} from '../Pricing'
import {money} from '../controls'
import {cover} from '../Shop'
import {Suggestions} from '../Academy'
import { LiveText, CartSelectionButton, OrderRows } from '../controls.jsx'
import { LightHeader } from '../SiteChrome'
import Footer from './Footer.jsx'

export default function Added() {
  return (
    <div className="bg-[#f8faf8] content-stretch flex flex-col items-start relative size-full" data-name="Giỏ hàng + Thông báo đã thêm">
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
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="Page title">
          <p data-action="cart" role="button" tabIndex={0} aria-label={"Giỏ hàng"} className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[36px]">
            Giỏ hàng
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b] text-[16px]"><LiveText slot="cart-caption" /></p>
          <CartSelectionButton />
        </div>
        <div className="content-stretch flex gap-[32px] items-start overflow-clip relative shrink-0 w-full" data-name="Cart + Summary">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-name="Cart Items">
            <OrderRows>{item => (<div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex gap-[24px] items-start overflow-clip p-[20px] relative rounded-[20px] shrink-0 w-full" data-name="Cart Item - Python từ cơ bản">
              <img alt="" className="h-[120px] relative rounded-[14px] shrink-0 w-[200px]" style={{objectFit:"cover"}} src={cover(item.name)} />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start leading-[normal] min-w-px not-italic overflow-clip relative" data-name="Info">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#047857] text-[12px] whitespace-nowrap">{item.category}</p>
                <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap">{item.name}</p>
                <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#64748b] text-[14px] w-[min-content]">{item.description}</p>
              </div>
              <div className="content-stretch flex flex-col items-end justify-between overflow-clip relative self-stretch shrink-0" data-name="Price + Remove">
                <div data-action="remove" role="button" tabIndex={0} aria-label={"Remove (X)"} className="border border-[#e5484d] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[16px] shrink-0 size-[32px]" data-name="Remove (X)">
                  <div className="relative shrink-0 size-[16px]" data-name="icon/x">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/e950b.svg" />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#014421] text-[24px] whitespace-nowrap"><del className="list-price">{money(item.list)}</del><Discount {...item}/> {item.formattedPrice}</p>
              </div>
            </div>)}</OrderRows><aside className="order-tip"><b>Sau khi đăng ký</b><p>Mở “Khóa học của tôi” để tiếp tục học và theo dõi tiến độ từng bài.</p></aside>
            
            
          </div>
          <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[28px] relative rounded-[20px] shrink-0 w-[520px]" data-name="Order Summary">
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
        <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Có thể bạn quan tâm">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[24px] whitespace-nowrap">
            Có thể bạn quan tâm
          </p>
          <Suggestions />
        </div>
      </div>
      <Footer />
      <div className="absolute bg-white border border-[#047857] border-solid content-stretch flex gap-[14px] items-center left-[1465px] overflow-clip px-[20px] py-[16px] rounded-[14px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.25)] top-[150px]" data-name="Toast - Đã thêm vào giỏ hàng">
        <div className="bg-[#047857] content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-name="icon/check-success">
          <div className="relative shrink-0 size-[16px]" data-name="icon/check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/1892d.svg" />
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[16px] whitespace-nowrap"><LiveText slot="added" /></p>
        <div data-action="cart" role="button" tabIndex={0} aria-label="Đóng thông báo" className="relative shrink-0 size-[20px]" data-name="Close (X)">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/fc9fc.svg" />
        </div>
      </div>
    </div>
  );
}
