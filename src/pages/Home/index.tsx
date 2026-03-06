import Input from "../../components/Input";
import Button from "../../components/Button";
import { Container, Form, Title } from "./style";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { IForm } from "./types";

const Home = () => {

    const schema = yup.object({
        email: yup.string().email('E-mail inválido').required('Campo obrigatório'),
        password: yup.string().min(6, 'No mínimo 6 caracteres').required('Campo obrigatório')
    }).required();

    const { control, formState: { errors, isValid } } = useForm<IForm>({ 
        resolver: yupResolver(schema), 
        mode: "onBlur",
        reValidateMode: "onChange" 
    })

    return (
        <Container>
            <Form>
                <Title>Login</Title>
                <Input name="email" placeholder="E-mail" control={control} errorMessage={errors?.email?.message} />
                <Input type="password" placeholder="Senha" name="password" control={control} errorMessage={errors?.password?.message} />
                {isValid ? <Button title="Entrar" disabled={false} onClick={() => alert("Login realizado com sucesso")} /> : <Button title="Entrar" disabled={true}/>}
            </Form>
        </Container>
    )
}

export default Home;