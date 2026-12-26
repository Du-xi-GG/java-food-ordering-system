'use client'
import Link from "next/link";
import {useForm} from "react-hook-form";
import {Button, Col, Row} from "reactstrap";
import {post} from "@/core/httpClient";
import {saveToken} from "@/core/auth";

export default function Login() {
    const {register, handleSubmit, formState: {errors}} = useForm({mode: "onSubmit"});

    const onSubmit = async (data) => {
        try {
            const result = await post("/auth/login", data);
            saveToken(result.data.token);
            window.location.href = "/profile";
        } catch (err) {
            alert("Pogresan email ili lozinka!");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2>Login</h2>
            <Row>
                <Col md={12} className="mb-3">
                    <input type="email" className="form-control" placeholder="Email" {...register("email", {required: "Email is required!"})}/>
                    {errors.email && <span className="text-danger">{errors.email.message}</span>}
                </Col>
                <Col md={12} className="mb-3">
                    <input type="password" className="form-control" placeholder="Password" {...register("password", {required: "Password is required!"})}/>
                    {errors.password && <span className="text-danger">{errors.password.message}</span>}
                </Col>
            </Row>
            <Button color="primary" type="submit">Login</Button>
            <p className="mt-3">Nemas nalog? <Link href="/register">Registruj se</Link></p>
        </form>
    );
}