import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './ConfirmModal.css'

export default function ConfirmModal({
    open,
    title = 'Confirmar acción',
    message,
    confirmLabel = 'Aceptar',
    cancelLabel = 'Cancelar',
    onConfirm,
    onCancel
}) {
    const cancelRef = useRef(null)
    const onCancelRef = useRef(onCancel)

    // Mantenemos la función de cancelar actualizada sin reiniciar el efecto
    useEffect(() => {
        onCancelRef.current = onCancel
    }, [onCancel])

    useEffect(() => {
        if (!open) return

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                onCancelRef.current?.()
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        cancelRef.current?.focus()

        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [open])

    if (!open) return null

    return createPortal(
        <div
            className="confirm-modal"
            onMouseDown={(event) => {
                // Cerrar solo si el click fue en el fondo, no en el diálogo
                if (event.target === event.currentTarget) {
                    onCancel()
                }
            }}
        >
            <div
                className="confirm-modal__dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirm-modal-title"
                aria-describedby="confirm-modal-message"
            >
                <h2 className="confirm-modal__title" id="confirm-modal-title">
                    {title}
                </h2>

                <p className="confirm-modal__message" id="confirm-modal-message">
                    {message}
                </p>

                <div className="confirm-modal__actions">
                    <button
                        type="button"
                        className="confirm-modal__button confirm-modal__button--cancel"
                        onClick={onCancel}
                        ref={cancelRef}
                    >
                        {cancelLabel}
                    </button>

                    <button
                        type="button"
                        className="confirm-modal__button confirm-modal__button--confirm"
                        onClick={onConfirm}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    )
}
