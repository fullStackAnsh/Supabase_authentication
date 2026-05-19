import { login, signup } from './login/actions'

export default async function HomePage({ searchParams }) {
  const params = await searchParams

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', fontFamily: 'sans-serif' }}>
      <h2>Welcome Back</h2>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '4px' }}>Email:</label>
          <input id="email" name="email" type="email" required style={{ width: '100%', padding: '8px' }} />
        </div>
        
        <div>
          <label htmlFor="password" style={{ display: 'block', marginBottom: '4px' }}>Password:</label>
          <input id="password" name="password" type="password" required style={{ width: '100%', padding: '8px' }} />
        </div>

        {params.error && (
          <p style={{ color: 'red', fontSize: '14px' }}>{params.error}</p>
        )}
        {params.message && (
          <p style={{ color: 'green', fontSize: '14px' }}>{params.message}</p>
        )}

        <button formAction={login} style={{ padding: '10px', background: '#0070f3', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Log in
        </button>
        <button formAction={signup} style={{ padding: '10px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Sign up
        </button>
      </form>
    </div>
  )
}