export interface IInput extends React.InputHTMLAttributes<HTMLInputElement> {
    name: string;
    control: any;
    errorMessage?: string;
}