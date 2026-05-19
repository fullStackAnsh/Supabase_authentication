import { createClient } from '@/utils/supabase/server'
import { logout } from '../login/actions'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    redirect('/login')
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Dashboard</h1>
      <p>Hello, <strong>{user.email}</strong>! You are securely logged in.</p>
      
      <form action={logout}>
        <button type="submit" style={{ padding: '8px 16px', background: '#e00', color: '#fff', border: 'none', cursor: 'pointer', marginTop: '20px' }}>
          Sign Out
        </button>
      </form>
    </div>
  )
}