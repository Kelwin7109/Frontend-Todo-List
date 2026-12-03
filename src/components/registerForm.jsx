import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
import { TermosDeUsoModal } from './TermosDeUsoModal'
import styles from '../styles/components/RegisterForm.module.css'

const schema = z
  .object({
    name: z.string().min(1, 'Informe seu nome.'),
    email: z.string().min(1, 'Informe seu e-mail.').email('E-mail inválido.'),
    password: z.string().min(6, 'A senha precisa ter pelo menos 6 caracteres.'),
    confirmPassword: z.string().min(1, 'Confirme sua senha.'),
    acceptTerms: z
      .boolean()
      .refine((value) => value === true, { message: 'É preciso aceitar os termos de uso.' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não conferem.',
    path: ['confirmPassword'],
  })

function RegisterForm() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [registerError, setRegisterError] = useState(null)
  const [termsOpen, setTermsOpen] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { acceptTerms: false } })

  async function onSubmit(data) {
    setRegisterError(null)
    try {
      await registerUser({ nome: data.name, email: data.email, senha: data.password })
      navigate('/dashboard')
    } catch (error) {
      setRegisterError(error.message)
    }
  }

  return (
    <Card className={styles.card}>
      <h1 className={styles.titulo}>Criar Conta</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        {registerError && <p className={styles.erroGeral}>{registerError}</p>}

        <Input
          label="Nome"
          type="text"
          placeholder="Seu Nome"
          autoComplete="name"
          {...register('name')}
        />
        {errors.name && <p className={styles.erroGeral}>{errors.name.message}</p>}

        <Input
          label="Email"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
          {...register('email')}
        />
        {errors.email && <p className={styles.erroGeral}>{errors.email.message}</p>}

        <Input
          label="Senha"
          id="senha"
          type="password"
          placeholder="••••••••"
          {...register('password')}
        />
        {errors.password && <p className={styles.erroGeral}>{errors.password.message}</p>}

        <Input
          label="Confirme a Senha"
          id="confirmar-senha"
          type="password"
          placeholder="Confirme a senha"
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <p className={styles.erroGeral}>{errors.confirmPassword.message}</p>
        )}

        <div className={styles.termosCampo}>
          <label className={styles.termos}>
            <input
              type="checkbox"
              className={styles.checkbox}
              {...register('acceptTerms')}
            />
            <span>
              Ao continuar, você aceita os{' '}
              <button
                type="button"
                className={styles.linkTermos}
                onClick={() => setTermsOpen(true)}
              >
                termos de uso
              </button>{' '}
              do ToDo List.
            </span>
          </label>
        </div>
        {errors.acceptTerms && (
          <p className={styles.erroTermos}>{errors.acceptTerms.message}</p>
        )}

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
        </Button>
      </form>

      <p className={styles.footer}>
        Já tem conta? <Link to="/login">entrar</Link>
      </p>

      <TermosDeUsoModal
        open={termsOpen}
        onClose={() => setTermsOpen(false)}
      />
    </Card>
  )
}

export { RegisterForm }
