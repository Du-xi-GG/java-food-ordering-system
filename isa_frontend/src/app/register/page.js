'use client'
import {useForm} from "react-hook-form";
import {Button, Col, Row} from "reactstrap";
import {post} from "@/core/httpClient";

export default function Register() {
    const {register, handleSubmit, formState: {errors}} = useForm({mode: "onSubmit"});

    const onSubmit = async (data) => {
        try {
            await post("/auth/signup", data);
            alert("Uspesna registracija, uloguj se.");
            window.location.href = "/login";
        } catch (err) {
            alert(err.response?.data?.detail ?? "Registracija nije uspela!");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2>Register</h2>
            <Row>
                <Col md={6} className="mb-3">
                    <input type="text" className="form-control" placeholder="First Name" {...register("firstName", {required: "First Name is required!"})}/>
                    {errors.firstName && <span className="text-danger">{errors.firstName.message}</span>}
                </Col>
                <Col md={6} className="mb-3">
                    <input type="text" className="form-control" placeholder="Last Name" {...register("lastName", {required: "Last Name is required!"})}/>
                    {errors.lastName && <span className="text-danger">{errors.lastName.message}</span>}
                </Col>
                <Col md={6} className="mb-3">
                    <input type="email" className="form-control" placeholder="Email" {...register("email", {required: "Email is required!"})}/>
                    {errors.email && <span className="text-danger">{errors.email.message}</span>}
                </Col>
                <Col md={6} className="mb-3">
                    <input type="text" className="form-control" placeholder="Contact number" {...register("contactNumber", {required: "Contact number is required!", pattern: {value: /^[0-9]{9,13}$/, message: "9-13 digits"}})}/>
                    {errors.contactNumber && <span className="text-danger">{errors.contactNumber.message}</span>}
                </Col>
                <Col md={12} className="mb-3">
                    <input type="text" className="form-control" placeholder="Address" {...register("address")}/>
                    {errors.address && <span className="text-danger">{errors.address.message}</span>}
                </Col>
                <Col md={12} className="mb-3">
                    <input type="password" className="form-control" placeholder="Password" {...register("password", {required: "Password is required!", minLength: {value: 6, message: "Min 6 characters"}})}/>
                    {errors.password && <span className="text-danger">{errors.password.message}</span>}
                </Col>
            </Row>
            <Button color="primary" type="submit">Register</Button>
        </form>
    );
}
