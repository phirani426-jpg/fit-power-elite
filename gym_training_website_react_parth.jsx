export default function PremiumGymWebsite() {
  const plans=[
    {name:'Silver',price:'₹999'},
    {name:'Gold',price:'₹1999'},
    {name:'Elite',price:'₹3999'}
  ];

  const stats=[
    {title:'Members',value:'12K+'},
    {title:'Transformations',value:'3K+'},
    {title:'Expert Trainers',value:'50+'},
    {title:'Workout Videos',value:'500+'}
  ];

  return (
    <div className='min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white'>

      <section className='h-screen flex items-center justify-center text-center px-6'>
        <div className='backdrop-blur-xl bg-white/10 p-10 rounded-[40px] shadow-2xl'>
          <h1 className='text-7xl font-extrabold'>FIT POWER ELITE AI</h1>
          <p className='mt-5 text-gray-300'>AI Powered Premium Gym Platform</p>
          <div className='flex gap-4 justify-center mt-8'>
            <button className='px-8 py-4 bg-red-500 rounded-2xl'>Get Started</button>
            <button className='px-8 py-4 border rounded-2xl'>Login / Signup</button>
          </div>
        </div>
      </section>

      <section className='p-10'>
      <h2 className='text-4xl font-bold text-center mb-8'>Live Dashboard</h2>
      <div className='grid md:grid-cols-4 gap-5'>
      {stats.map((s,i)=>(
      <div key={i} className='bg-white/10 p-6 rounded-3xl backdrop-blur-xl text-center'>
      <h3 className='text-gray-400'>{s.title}</h3>
      <div className='text-4xl font-bold mt-2'>{s.value}</div>
      </div>
      ))}
      </div>
      </section>

      <section className='p-10'>
      <h2 className='text-4xl text-center font-bold mb-8'>AI Fitness Features</h2>
      <div className='grid md:grid-cols-3 gap-6'>
      <div className='bg-zinc-900 p-8 rounded-3xl'>🤖 AI Chat Coach</div>
      <div className='bg-zinc-900 p-8 rounded-3xl'>📈 Progress Analytics</div>
      <div className='bg-zinc-900 p-8 rounded-3xl'>📅 Trainer Booking</div>
      <div className='bg-zinc-900 p-8 rounded-3xl'>💳 Payment Integration</div>
      <div className='bg-zinc-900 p-8 rounded-3xl'>🎥 Premium Workout Videos</div>
      <div className='bg-zinc-900 p-8 rounded-3xl'>🏆 Achievements & Rewards</div>
      </div>
      </section>

      <section className='p-12'>
      <h2 className='text-4xl text-center font-bold mb-8'>Membership Plans</h2>
      <div className='grid md:grid-cols-3 gap-8'>
      {plans.map((p,i)=>(<div key={i} className='bg-gradient-to-b from-zinc-800 to-black p-8 rounded-3xl hover:scale-105 transition'>
      <h3 className='text-3xl'>{p.name}</h3>
      <div className='text-5xl my-4'>{p.price}</div>
      <button className='bg-red-500 p-3 rounded-xl w-full'>Upgrade</button>
      </div>))}
      </div>
      </section>

      <footer className='p-8 text-center border-t border-zinc-800'>© 2026 FIT POWER ELITE AI</footer>
    </div>
  )
}