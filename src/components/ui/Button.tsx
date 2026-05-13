import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'link';
type Size = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
}

const variantClass: Record<Variant, string> = {
    primary:   'btn-primary',
    secondary: 'btn-secondary',
    outline:   'btn-outline',
    link: 'btn-link',
};

const sizeClass: Record<Size, string> = {
    sm:   'btn-sm',
    md:   'btn-md',
    lg:   'btn-lg',
    icon: 'btn-icon',
};

const Button = ({
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
}: ButtonProps) => {
    return (
        <button
            type="button"
            className={[
                variantClass[variant],
                sizeClass[size],
                className,
            ].join(' ')}
            {...rest}
        >
            {children}
        </button>
    );
};

export default Button;
