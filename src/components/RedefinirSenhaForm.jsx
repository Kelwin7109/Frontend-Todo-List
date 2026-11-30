import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useSearchParams } from 'react-router-dom'
import { z } from 'zod'

import { userService } from '../services/userServer'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
import styles from '../styles/components/RecuperarSenhaForm.module.css'

const schema = z
  .object({
    newPassword: z.string().min(6, 'A senha precisa ter pelo menos 6 caracteres.'),
    confirmPassword: z.string().min(1, 'Confirme a nova senha.'),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: 'As senhas não conferem.',
    path: ['confirmPassword'],
  })

function RedefinirSenhaForm() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const [mensagem, setMensagem] = useState(null)
  const [erroGeral, setErroGeral] = useState(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  async function onSubmit({ newPassword }) {
    setErroGeral(null)
    try {
      const resposta = await userService.resetPassword(token, newPassword)
      setMensagem(resposta.mensagem)
    } catch (error) {
      setErroGeral(error.message)
    }
  }

  if (!token) {
    return (
      <Card className={styles.card}>
        <h1 className={styles.titulo}>Link incompleto</h1>
        <p className={styles.mensagem}>
          Abra o link recebido por e-mail ou peça um novo link.
        </p>
        <Link to="/reset-password" className={styles.link}>
          Pedir um novo link
        </Link>
      </Card>
    )
  }

  if (mensagem) {
    return (
      <Card className={styles.card}>
        <h1 className={styles.titulo}>Senha alterada</h1>
        <p className={styles.mensagem}>{mensagem}</p>
        <Link to="/login" className={styles.link}>
          Ir para o login
        </Link>
      </Card>
    )
  }

  return (
    <Card className={styles.card}>
      <h1 className={styles.titulo}>Criar nova senha</h1>
      <p className={styles.mensagem}>Escolha uma senha com pelo menos 6 caracteres.</p>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.formulario} noValidate>
        <Input
          label="Nova senha"
          id="novaSenha"
          type="password"
          autoComplete="new-password"
          error={errors.newPassword?.message}
          {...register('newPassword')}
        />
        <Input
          label="Confirmar nova senha"
          id="confirmarSenha"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        {erroGeral ? (
          <p role="alert" className={styles.erroGeral}>
            {erroGeral}
          </p>
        ) : null}
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando...' : 'Salvar nova senha'}
        </Button>
      </form>
      <p className={styles.rodape}>
        <Link to="/reset-password">Pedir um novo link</Link>
      </p>
    </Card>
  )
}

export { RedefinirSenhaForm }
