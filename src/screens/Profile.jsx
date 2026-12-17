import React, { useContext } from 'react'
import { FieldControl, LiveText, State, money } from '../controls.jsx'
import { LightHeader } from '../SiteChrome'
import Footer from './Footer.jsx'

const tabs = { profile: 'Hồ sơ cá nhân', orders: 'Lịch sử đơn hàng', settings: 'Cài đặt tài khoản' }

export default function Profile() {
  const { profile, orders, profileTab, preferences } = useContext(State)
  const title = tabs[profileTab]
  return (
    <div className="bg-[#f8faf8] content-stretch flex flex-col items-start relative size-full" data-name="Hồ sơ cá nhân">
      <LightHeader />
      <div className="content-stretch flex flex-col gap-[28px] items-start overflow-clip px-[120px] py-[40px] relative shrink-0 w-full" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex gap-[8px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 text-[14px] whitespace-nowrap" data-name="Breadcrumb">
          <p data-action="home" role="button" tabIndex={0} aria-label={"Trang chủ"} className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b]">
            Trang chủ
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#94a3b8]">
            /
          </p>
          <p data-action="profile" role="button" tabIndex={0} aria-label={"Hồ sơ cá nhân"} className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#0f172a]">
            Hồ sơ cá nhân
          </p>
          {profileTab !== 'profile' && <><span>/</span><span className="text-[#0f172a]">{title}</span></>}
        </div>
        <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[36px] whitespace-nowrap">
          {title}
        </p>
        <div className="content-stretch flex gap-[32px] items-start overflow-clip relative shrink-0 w-full" data-name="Sidebar + Main">
          <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[16px] relative rounded-[20px] shrink-0 w-[300px]" data-name="Menu bên trái">
            {Object.entries(tabs).map(([action, label]) => {
              const active = profileTab === action
              return (
                <div key={action} data-action={action} role="button" tabIndex={0} aria-current={active ? 'page' : undefined}
                  className={`content-stretch flex h-[46px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full ${active ? 'bg-[#ecfdf5] border border-[#047857] border-solid' : ''}`}
                  data-name={`Menu - ${label}${active ? ' (selected)' : ''}`}>
                  <p className={`text-[16px] ${active ? 'font-semibold text-[#0f172a]' : 'font-normal text-[#64748b]'}`}>{label}</p>
                </div>
              )
            })}
          </div>
          {profileTab === 'settings' ? <AccountSettings /> :
           profileTab === 'orders' ? <OrderHistory orders={orders} /> :
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative" data-name="Main column">
            <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex gap-[24px] items-center overflow-clip px-[28px] py-[24px] relative rounded-[20px] shrink-0 w-full" data-name="Thông tin tài khoản">
              <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[44px] shrink-0 size-[88px]" style={{ backgroundColor: profile.avatarColor || '#014421' }} data-name="Avatar large">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[36px] text-white whitespace-nowrap">
                  <LiveText slot="account-initial" />
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start leading-[normal] min-w-px not-italic overflow-clip relative whitespace-nowrap" data-name="Name + Email">
                <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#0f172a] text-[24px]"><LiveText slot="account-name" /></p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b] text-[16px]"><LiveText slot="account-email" /></p>
              </div>
              <div data-action="avatar" role="button" tabIndex={0} aria-label={"Đổi ảnh"} className="border border-[#e2e8f0] border-solid content-stretch flex h-[44px] items-center justify-center overflow-clip relative rounded-[12px] shrink-0 w-[120px]" data-name="Button - Đổi ảnh">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#014421] text-[15px] whitespace-nowrap">
                  Đổi ảnh
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex gap-[24px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-name="Thống kê">
              <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip px-[24px] py-[20px] relative rounded-[20px]" data-name="Stat - Khóa học đã mua">
                <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#014421] text-[32px]">
                  5
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b] text-[15px]">
                  Khóa học đã mua
                </p>
              </div>
              <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip px-[24px] py-[20px] relative rounded-[20px]" data-name="Stat - Bài đã hoàn thành">
                <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#014421] text-[32px]">
                  18
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b] text-[15px]">
                  Bài đã hoàn thành
                </p>
              </div>
              <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip px-[24px] py-[20px] relative rounded-[20px]" data-name="Stat - Tổng thời gian học">
                <p className="font-['Inter:Bold'] font-bold relative shrink-0 text-[#014421] text-[32px]">
                  9 giờ
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#64748b] text-[15px]">
                  Tổng thời gian học
                </p>
              </div>
            </div>
            {preferences.showResume && (
            <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[28px] relative rounded-[20px] shrink-0 w-full" data-name="Tiếp tục học">
              <p data-action="lesson" role="button" tabIndex={0} aria-label={"Tiếp tục học"} className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[22px] whitespace-nowrap">
                Tiếp tục học
              </p>
              <div className="content-stretch flex gap-[20px] items-center overflow-clip relative shrink-0 w-full" data-name="Course - HTML & CSS cho người mới">
                <img alt="HTML & CSS cho người mới" className="h-[64px] object-cover relative rounded-[12px] shrink-0 w-[88px]" src="/assets/e3e43.png" />
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px overflow-clip relative" data-name="Frame">
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap">{`HTML & CSS cho người mới`}</p>
                  <div className="bg-[#e2e8f0] content-stretch flex h-[8px] items-start overflow-clip relative rounded-[4px] shrink-0 w-[420px]" data-name="Progress track">
                    <div className="bg-[#047857] h-[8px] relative shrink-0 w-[273px]" data-name="Progress fill 65%" />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[15px] w-[150px]">
                  65% • 13/20 bài
                </p>
                <div data-action="lesson" role="button" tabIndex={0} aria-label={"Học tiếp bài 14"} className="bg-[#014421] content-stretch flex h-[44px] items-center justify-center overflow-clip relative rounded-[12px] shrink-0 w-[170px]" data-name="Button - Học tiếp bài 14">
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap">
                    Học tiếp bài 14
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-center overflow-clip relative shrink-0 w-full" data-name="Course - JavaScript căn bản">
                <img alt="JavaScript căn bản" className="h-[64px] object-cover relative rounded-[12px] shrink-0 w-[88px]" src="/assets/305c2.png" />
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px overflow-clip relative" data-name="Frame">
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap">
                    JavaScript căn bản
                  </p>
                  <div className="bg-[#e2e8f0] content-stretch flex h-[8px] items-start overflow-clip relative rounded-[4px] shrink-0 w-[420px]" data-name="Progress track">
                    <div className="bg-[#047857] h-[8px] relative shrink-0 w-[105px]" data-name="Progress fill 25%" />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[15px] w-[150px]">
                  25% • 5/20 bài
                </p>
                <div data-action="lesson" role="button" tabIndex={0} aria-label={"Học tiếp bài 6"} className="border border-[#e2e8f0] border-solid content-stretch flex h-[44px] items-center justify-center overflow-clip relative rounded-[12px] shrink-0 w-[170px]" data-name="Button - Học tiếp bài 6">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#014421] text-[15px] whitespace-nowrap">
                    Học tiếp bài 6
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-center overflow-clip relative shrink-0 w-full" data-name="Course - Python từ cơ bản">
                <img alt="Python từ cơ bản" className="h-[64px] object-cover relative rounded-[12px] shrink-0 w-[88px]" src="/assets/d9003.png" />
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px overflow-clip relative" data-name="Frame">
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[17px] whitespace-nowrap">
                    Python từ cơ bản
                  </p>
                  <div className="bg-[#e2e8f0] h-[8px] relative rounded-[4px] shrink-0 w-[420px]" data-name="Progress track" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[15px] w-[150px]">
                  0% • 0/16 bài
                </p>
                <div data-action="lesson" role="button" tabIndex={0} aria-label={"Bắt đầu bài 1"} className="border border-[#e2e8f0] border-solid content-stretch flex h-[44px] items-center justify-center overflow-clip relative rounded-[12px] shrink-0 w-[170px]" data-name="Button - Bắt đầu bài 1">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#014421] text-[15px] whitespace-nowrap">
                    Bắt đầu bài 1
                  </p>
                </div>
              </div>
            </div>
            )}
            <div className="bg-white border border-[#e2e8f0] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[28px] relative rounded-[20px] shrink-0 w-full" data-name="Thông tin cá nhân">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[22px] whitespace-nowrap">
                Thông tin cá nhân
              </p>
              <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-name="Frame">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-name="Field - Họ và tên">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                    Họ và tên
                  </p>
                  <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[15px] whitespace-nowrap">
                      Nguyễn Văn A
                    </p>
                  <FieldControl field={"name"} label={"Họ và tên"} hint={"Nguyễn Văn A"} /></div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-name="Field - Số điện thoại">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                    Số điện thoại
                  </p>
                  <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[15px] whitespace-nowrap">
                      0901 234 567
                    </p>
                  <FieldControl field={"phone"} label={"Số điện thoại"} hint={"0901 234 567"} /></div>
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-name="Frame">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-name="Field - Email">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                    Email
                  </p>
                  <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[15px] whitespace-nowrap">
                      user123@gmail.com
                    </p>
                  <FieldControl field={"email"} label={"Email"} hint={"user123@gmail.com"} /></div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-name="Field - Ngày sinh">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">
                    Ngày sinh
                  </p>
                  <div className="bg-[#f8fafc] border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center overflow-clip px-[16px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[15px] whitespace-nowrap">
                      01/01/2003
                    </p>
                  <FieldControl field={"birthday"} label={"Ngày sinh"} hint={"01/01/2003"} /></div>
                </div>
              </div>
              <div className="content-stretch flex gap-[12px] items-start justify-end overflow-clip relative shrink-0 w-full" data-name="Actions">
                <div data-action="reset-profile" role="button" tabIndex={0} aria-label={"Hủy"} className="border border-[#e2e8f0] border-solid content-stretch flex h-[48px] items-center justify-center overflow-clip relative rounded-[12px] shrink-0 w-[120px]" data-name="Button - Hủy">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#014421] text-[15px] whitespace-nowrap">
                    Hủy
                  </p>
                </div>
                <div data-action="save-profile" role="button" tabIndex={0} aria-label={"Lưu thay đổi"} className="bg-[#014421] content-stretch flex h-[48px] items-center justify-center overflow-clip relative rounded-[12px] shrink-0 w-[160px]" data-name="Button - Lưu thay đổi">
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap">
                    Lưu thay đổi
                  </p>
                </div>
              </div>
            </div>
          </div>}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function OrderHistory({ orders }) {
  return (
    <section className="flex flex-[1_0_0] flex-col gap-[24px] text-[#0f172a]" aria-label="Lịch sử đơn hàng">
      {orders.length === 0 && (
        <p className="bg-white border border-[#e2e8f0] border-solid rounded-[20px] p-[28px] text-[#64748b]">
          Bạn chưa có đơn hàng nào.
        </p>
      )}
      {orders.map(order => (
        <article key={order.id} className="bg-white border border-[#e2e8f0] border-solid rounded-[20px] p-[28px] flex flex-col gap-[16px]">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[20px]">#{order.id}</h2>
            <time className="text-[#64748b]">{new Date(order.createdAt).toLocaleString('vi-VN')}</time>
          </div>
          {order.courses.map(name => <p key={name}>{name}</p>)}
          <div className="flex items-center justify-between font-semibold text-[#014421]">
            <span>Đã thanh toán</span>
            <span className="text-[20px]">{money(order.total)}</span>
          </div>
        </article>
      ))}
    </section>
  )
}

function AccountSettings() {
  const { preferences, setPreferences } = useContext(State)
  const settings = [
    ['showUnread', 'Số thông báo chưa đọc', 'Hiển thị số thông báo chưa đọc trên biểu tượng chuông.'],
    ['showResume', 'Tiếp tục học', 'Hiển thị các khóa học đang học trong hồ sơ cá nhân.']
  ]

  return (
    <section className="account-settings" aria-label="Cài đặt tài khoản">
      <h2>Tùy chọn hiển thị</h2>
      <p>Thay đổi được lưu tự động trên trình duyệt này.</p>
      {settings.map(([key, label, description]) => (
        <button key={key} type="button" role="switch" aria-label={label}
          aria-describedby={'setting-' + key}
          aria-checked={preferences[key]}
          onClick={() => setPreferences(prev => ({ ...prev, [key]: !prev[key] }))}>
          <span>
            <strong>{label}</strong>
            <small id={'setting-' + key}>{description}</small>
          </span>
          <span className="setting-toggle" aria-hidden="true" />
        </button>
      ))}
    </section>
  )
}
