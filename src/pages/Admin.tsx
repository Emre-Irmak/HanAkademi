import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'

const Admin = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    try {
      const res = await axios.post('/api/login', { username, password })
      if (res.data.success) {
        login()
        navigate('/')
      }
    } catch (err: any) {
      if (err.response && err.response.data && err.response.data.message) {
        setErrorMsg(err.response.data.message)
      } else {
        setErrorMsg('Sunucu hatası veya bağlantı problemi')
      }
    }
  }

  // Not checking isLoggedIn early since login will bounce the user away

  return (
    <div className="min-h-screen flex items-center justify-center bg-accent-50">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md flex flex-col gap-6 border border-primary-200"
      >
        <h2 className="h2-title text-center text-primary-500 mb-4">Admin Girişi</h2>
        {errorMsg && <div className="bg-red-50 text-red-600 p-3 rounded text-sm text-center font-semibold">{errorMsg}</div>}
        <input
          type="text"
          placeholder="Kullanıcı Adı"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="input-field"
          required
        />
        <input
          type="password"
          placeholder="Şifre"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="input-field"
          required
        />
        <button type="submit" className="btn-primary btn-lg w-full">Giriş Yap</button>
      </form>
    </div>
  )
}

export default Admin
