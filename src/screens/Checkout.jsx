import {useContext} from 'react'
import {Discount} from "../CoursePresentation"
import {Breakdown} from '../Pricing'
import {money} from '../controls'
import { cover } from '../Shop'
import { FieldControl, LiveText, OrderRows, State, CheckoutPayButton } from '../controls.jsx'
import { LightHeader } from '../SiteChrome'
import Footer from './Footer.jsx'

export default function Checkout() {
  const {paymentMethod}=useContext(State)
  return (
    <div className="bg-[#f8faf8] content-stretch flex flex-col items-start relative size-full" data-name="Thanh toán">
      <LightHeader />
      <div className="content-stretch flex flex-col gap-[32px] items-start overflow-clip px-[120px] py-[40px] relative shrink-0 w-full" data-name="Content">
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
            Thanh toán
          </p>
        </div>
        <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-name="Title + Stepper">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[36px] whitespace-nowrap">
            Thanh toán
          </p>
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
            <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0" data-name="Step 2 - Thanh toán (current)">
              <div className="bg-[#014421] content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Step circle">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap">
                  2
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[14px] whitespace-nowrap">
                Thanh toán
              </p>
            </div>
            <div className="content-stretch flex flex-col h-[44px] items-start justify-center overflow-clip relative shrink-0 w-[90px]" data-name="Connector">
              <div className="bg-[#e2e8f0] h-[2px] relative shrink-0 w-full" data-name="Rectangle" />
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-center overflow-clip relative shrink-0" data-name="Step 3 - Xác nhận (todo)">
              <div className="border-2 border-[#e2e8f0] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-name="Step circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[18px] whitespace-nowrap">
                  3
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                Xác nhận
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[32px] items-start overflow-clip relative shrink-0 w-full" data-name="Form + Summary">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative" data-name="Left column">
            <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[28px] relative rounded-[20px] shrink-0 w-full" data-name="Thông tin thanh toán">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap">
                Thông tin thanh toán
              </p>
              <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-name="Name + Phone">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-name="Field - Họ và tên">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                    Họ và tên
                  </p>
                  <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[15px] whitespace-nowrap">
                      Nhập họ và tên
                    </p>
                  <FieldControl field={"name"} label={"Họ và tên"} hint={"Nhập họ và tên"} /></div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-name="Field - Số điện thoại">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                    Số điện thoại
                  </p>
                  <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[15px] whitespace-nowrap">
                      Nhập số điện thoại
                    </p>
                  <FieldControl field={"phone"} label={"Số điện thoại"} hint={"Nhập số điện thoại"} /></div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="Field - Email nhận hóa đơn & khóa học">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">{`Email nhận hóa đơn & khóa học`}</p>
                <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[15px] whitespace-nowrap">
                    email@example.com
                  </p>
                <FieldControl field={"email"} label={"Email nhận hóa đơn & khóa học"} hint={"email@example.com"} /></div>
              </div>
            </div>
            <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[28px] relative rounded-[20px] shrink-0 w-full" data-name="Phương thức thanh toán">
              <p data-action="methods" role="button" tabIndex={0} aria-label={"Phương thức thanh toán"} className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap">
                Phương thức thanh toán
              </p>
              <div data-action="method" role="button" tabIndex={0} aria-label="Thẻ ghi nợ / tín dụng" className={`payment-method border border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip px-[20px] py-[18px] relative rounded-[14px] shrink-0 w-full ${paymentMethod==='card'?'is-selected':''}`} data-name="Method - Thẻ ghi nợ / tín dụng (selected)" data-method="card" aria-pressed={paymentMethod==='card'}>
                <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-name="Frame">
                  <div className="payment-radio" data-name="Radio" />
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap">
                    Thẻ ghi nợ / tín dụng
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Card fields" hidden={paymentMethod!=='card'}>
                  <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="Field - Số thẻ">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                      Số thẻ
                    </p>
                    <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[15px] whitespace-nowrap">
                        1234 5678 9012 3456
                      </p>
                    <FieldControl field={"card"} label={"Số thẻ"} hint={"1234 5678 9012 3456"} /></div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-name="Field - Tên in trên thẻ">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                      Tên in trên thẻ
                    </p>
                    <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[15px] whitespace-nowrap">
                        NGUYEN VAN A
                      </p>
                    <FieldControl field={"holder"} label={"Tên in trên thẻ"} hint={"NGUYEN VAN A"} /></div>
                  </div>
                  <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full" data-name="Frame">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-name="Field - MM / YY">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                        MM / YY
                      </p>
                      <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[15px] whitespace-nowrap">
                          MM / YY
                        </p>
                      <FieldControl field={"expiry"} label={"MM / YY"} hint={"MM / YY"} /></div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-name="Field - CVV">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                        CVV
                      </p>
                      <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[15px] whitespace-nowrap">
                          •••
                        </p>
                      <FieldControl field={"cvv"} label={"CVV"} hint={"•••"} /></div>
                    </div>
                  </div>
                </div>
              </div>
              <div data-action="method" role="button" tabIndex={0} aria-label={"Ví MoMo"} className={`payment-method border border-solid content-stretch flex flex-col items-start overflow-clip px-[20px] py-[18px] relative rounded-[14px] shrink-0 w-full ${paymentMethod==='momo'?'is-selected':''}`} data-name="Method - Ví MoMo" data-method="momo" aria-pressed={paymentMethod==='momo'}>
                <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-name="Frame">
                  <div className="payment-radio" data-name="Radio" />
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap">
                    Ví MoMo
                  </p>
                </div>
              </div>
              <div data-action="method" role="button" tabIndex={0} aria-label={"ZaloPay"} className={`payment-method border border-solid content-stretch flex flex-col items-start overflow-clip px-[20px] py-[18px] relative rounded-[14px] shrink-0 w-full ${paymentMethod==='zalo'?'is-selected':''}`} data-name="Method - ZaloPay" data-method="zalo" aria-pressed={paymentMethod==='zalo'}>
                <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-name="Frame">
                  <div className="payment-radio" data-name="Radio" />
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap">
                    ZaloPay
                  </p>
                </div>
              </div>
              <div data-action="method" role="button" tabIndex={0} aria-label={"Chuyển khoản QR ngân hàng"} className={`payment-method border border-solid content-stretch flex flex-col items-start overflow-clip px-[20px] py-[18px] relative rounded-[14px] shrink-0 w-full ${paymentMethod==='qr'?'is-selected':''}`} data-name="Method - Chuyển khoản QR ngân hàng" data-method="qr" aria-pressed={paymentMethod==='qr'}>
                <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-name="Frame">
                  <div className="payment-radio" data-name="Radio" />
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap">
                    Chuyển khoản QR ngân hàng
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[28px] relative rounded-[20px] shrink-0 w-[520px]" data-name="Order Summary">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[20px] whitespace-nowrap"><LiveText slot="order-title" /></p>
            <OrderRows>{item => (<div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-name="Item - Python từ cơ bản">
              <img alt="" className="relative rounded-[12px] shrink-0 size-[64px]" style={{objectFit:"cover"}} src={cover(item.name)} />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic overflow-clip relative whitespace-nowrap" data-name="Frame">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#0f172a] text-[16px]">{item.name}</p>
                <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#047857] text-[15px]"><del className="list-price">{money(item.list)}</del><Discount {...item}/> {item.formattedPrice}<small className="line-saving">Giảm {money(item.saving)}</small></p>
              </div>
            </div>)}</OrderRows>
            
            
            <div className="bg-[#e2e8f0] h-px relative shrink-0 w-full" data-name="Divider" />
            <Breakdown />
            <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] not-italic overflow-clip relative shrink-0 text-[#0f172a] w-full whitespace-nowrap" data-name="Row - Tổng cộng">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[15px]">
                Tổng cộng
              </p>
              <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[32px]"><LiveText slot="total" /></p>
            </div>
            <CheckoutPayButton />
            <div data-action="cart" role="button" tabIndex={0} aria-label={"←  Quay lại giỏ hàng"} className="border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center justify-center overflow-clip relative rounded-[12px] shrink-0 w-full" data-name="Button - ←  Quay lại giỏ hàng">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#014421] text-[17px] whitespace-pre">{`←  Quay lại giỏ hàng`}</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
