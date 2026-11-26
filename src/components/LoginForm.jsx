import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
import styles from '../styles/components/LoginForm.module.css'

const schema = z.object({
  email: z.string().min(1, 'Informe seu e-mail.').email('E-mail inválido.'),
  password: z.string().min(1, 'Informe sua senha.'),
})

function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [credentialsError, setCredentialsError] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  async function onSubmit(data) {
    setCredentialsError(null)
    const user = await login(data.email, data.password)

    if (!user) {
      setCredentialsError('E-mail ou senha incorretos.')
      return
    }

    navigate('/dashboard')
  }

  return (
    <Card className={styles.card}>
      <h1 className={styles.title}>Entrar</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        {credentialsError && <p className={styles.erro}>{credentialsError}</p>}

        <Input
          label="Email"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
          {...register('email')}
        />
        {errors.email && <p className={styles.erro}>{errors.email.message}</p>}

        <Input
          label="Senha"
          id="password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          {...register('password')}
        />
        {errors.password && <p className={styles.erro}>{errors.password.message}</p>}

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>

      <p className={styles.footer}>
        Não tem conta? <Link to="/register">cadastrar-se</Link>
      </p>

      <p className={styles.footer}> <Link to="/reset-password">esqueci minha senha</Link>
      </p>

    </Card>

  )
}

export { LoginForm }