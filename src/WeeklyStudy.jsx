const days=['T2','T3','T4','T5','T6','T7','CN']
const minutes=[35,40,25,50,45,0,0]
const goal=30
const total=minutes.reduce((a,b)=>a+b,0)
const target=goal*days.length
const scale=Math.max(...minutes,goal)
const duration=n=>Math.floor(n/60)+' giờ '+n%60+' phút'

export default function WeeklyStudy(){
 return <section className="weekly-study">
  <header>
   <div><h2>Tiến độ học tập tuần này</h2>
    <p>Tổng thời gian tích lũy tuần này: <strong>{duration(total)}</strong> / Mục tiêu: {duration(target)}</p>
   </div>
   <strong>Đạt {Math.round(100*total/target)}% mục tiêu</strong>
  </header>
  <div className="weekly-chart">
   <div className="weekly-goal" style={{bottom:goal/scale*150+38}}>Mục tiêu: {goal}p/ngày</div>
   {minutes.map((value,i)=><div className="weekly-day" key={days[i]}>
    <strong>{value}p</strong>
    <span style={{height:Math.max(3,150*value/scale)}}/>
    <b>{days[i]}</b>
   </div>)}
  </div>
 </section>
}
