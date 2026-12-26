'use client'
import {useEffect} from "react";
import {useForm} from "react-hook-form";
import {Button, Col, Row} from "reactstrap";
import {get, put} from "@/core/httpClient";
import {getLoggedUser, logout} from "@/core/auth";

export default function Profile() {
    const {register, handleSubmit, reset, formState: {errors}} = useForm({mode: "onSubmit"});

    useEffect(() => {
        get("/user/me").then((result) => reset(result.data));
    }, [reset]);

    const onSubmit = async (data) => {
        try {
            await put("/user/me", data);
            alert("Podaci su sacuvani!");
            // token je vezan za email, pa posle promene mora nova prijava
            if (data.email !== getLoggedUser()?.sub) logout();
        } catch (err) {
            alert("Izmena nije uspela!");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <h2>Moj profil</h2>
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
            </Row>
            <Button color="success" type="submit">Save</Button>
        </form>
    );
}
