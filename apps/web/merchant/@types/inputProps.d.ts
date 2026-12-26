interface InputProps {

    label: string;
    name: string;
    type?: 'text' | 'email' | 'password' | 'number',
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean
    required?: boolean
}