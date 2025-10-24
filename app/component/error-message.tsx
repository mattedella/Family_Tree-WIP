'use client';

interface ErrorMessageProps {
    message: string;
    onClose?: () => void;
}

export default function ErrorMessage({ message, onClose }: ErrorMessageProps) {
    return (
        <div className="error-message">
            <div className="error-content">
                <span className="error-icon">⚠️</span>
                <p>{message}</p>
                {onClose && (
                    <button onClick={onClose} className="error-close">
                        ×
                    </button>
                )}
            </div>
        </div>
    );
}