import styles from '../styles/components/Select.module.css'

function Select({
	label,
	id,
	error,
	className = '',
	children,
	...props
}) {
	return (
		<div className={styles.field}>
			{label ? (
				<label htmlFor={id} className={styles.label}>
					{label}
				</label>
			) : null}
			<select
				id={id}
				className={`${styles.select} ${error ? styles.selectError : ''} ${className}`}
				aria-invalid={error ? true : undefined}
				{...props}
			>
				{children}
			</select>
			{error ? <span className={styles.errorText}>{error}</span> : null}
		</div>
	)
}

export { Select }
