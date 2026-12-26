interface ButtonProps {
    text: string;
    variant?: 'primary' | 'secondary';
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
}