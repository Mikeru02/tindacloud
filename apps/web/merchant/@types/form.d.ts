interface FormProps {
    header: string,
    subHeader: string,
    fields: FormFields[]
}

interface FormFields {
    name: string,
    label: string,
    type?: 'text' | 'email' | 'password' | 'number',
    required?: boolean
}