import { FC } from 'react';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { Text, Button } from 'shared/components'
import './confirmModal.component.scss';

interface ConfirmModalProps {
    title?: string;
    message?: string;
    onConfirm: () => void;
    onCancel: () => void;
    loading?: boolean;
    success?: boolean;
    error?: string | null;
}

export const ConfirmModal: FC<ConfirmModalProps> = (
    {
        title = "Confirmar acción",
        message = "¿Estás seguro que deseas continuar?",
        onConfirm,
        onCancel,
        loading = false,
        success = false,
        error = null
    }
) => {
    console.log(loading, success, error);
    return (
        <section className="modal-overlay">
            <article className="modal-content">
                {
                    success ? (
                        <>
                            <CheckCircle2 className="modal-icon success" size={48} />
                            <h3 className="modal-title">¡Éxito!</h3>
                            <p className="modal-message">Se eliminó correctamente</p>
                        </>
                    )
                        : error ? (
                            <>
                                <XCircle className="modal-icon error" size={48} />
                                <h3 className="modal-title">Error</h3>
                                <p className="modal-message">{error}</p>
                                <div className="modal-actions">
                                    <button className="btn-confirm" onClick={onCancel}>
                                        Cerrar
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Text component='h3' text={title} className="modal-title" />
                                <Text component='p' text={message} className="modal-message" />
                                <div className="modal-actions">
                                    <Button
                                        component='button'
                                        className="btn-cancel"
                                        onClick={onCancel}
                                        text='Cancelar'
                                        disabled={false}
                                    />
                                    <Button
                                        component='button'
                                        className="btn-confirm"
                                        onClick={onConfirm}
                                        disabled={false}
                                        text={loading ? (
                                            <Loader2 className="spin" size={18} />
                                        ) : (
                                            "Confirmar"
                                        )}
                                    />
                                </div>
                            </>
                        )
                }

            </article>
        </section>

    )
}

export default ConfirmModal