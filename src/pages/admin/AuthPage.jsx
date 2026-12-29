import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/AuthContext'

export default function AuthPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const login = async () => {
    setError('')
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        setError(error.message)
        return
      }

      // Check user role - in a real app, you'd check this from user metadata
      // For now, redirect to dashboard
      navigate('/admin')
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.')
    }
  }

  const signup = async () => {
    setError('')
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          email: email,
        },
      })

      if (error) {
        setError(error.message)
        return
      }
      setError('Conta criada! Por favor, faça login.')
    } catch (err) {
      setError('Erro ao criar conta. Tente novamente.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow max-w-md w-full">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Painel Administrativo
        </h2>

        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-800">
            {error}
          </div>
        })

        <form>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sua senha"
              className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex space-x-3">
            <button
              type="submit"
              onClick={login}
              className="flex-1 btn btn-secondary"
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={signup}
              className="flex-1 btn"
            >
              Cadastro
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}