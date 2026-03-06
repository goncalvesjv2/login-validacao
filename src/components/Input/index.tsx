import { Controller } from "react-hook-form";
import { ErrorText, InputContainer } from "./style";
import { IInput } from "./types";

const Input = ({ name, control, errorMessage, ...rest }: IInput) => {
    return (
        <>
            <InputContainer>
                <Controller
                    name={name}
                    control={control}
                    render={({ field: { onChange, onBlur, ref, value } }) => <input {...rest} onChange={onChange} onBlur={onBlur} ref={ref} value={value} />}
                />
            </InputContainer>
            {errorMessage ? <ErrorText>{errorMessage}</ErrorText> : null}
        </>
    )
}

export default Input;