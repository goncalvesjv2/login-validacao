import { ButtonContainer } from "./style";
import { IButton } from "./types";

const Button = ({title, onClick, disabled}: IButton) => {
    return (
        <ButtonContainer disabled={disabled} onClick={onClick}>{title}</ButtonContainer>
    )
}

export default Button;