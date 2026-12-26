'use client'
import {useForm} from "react-hook-form";
import {Button, Col, Row} from "reactstrap";
import {post} from "@/core/httpClient";
import {useTestActions} from "@/context/testContext";
import { testAction } from "@/context/testContext";


export default function UserCreate() {
    const {
        register,
        watch,
        handleSubmit,
        reset,
        formState: {errors}
    }    = useForm({
        mode: "onSubmit"
    });

    const { state, dispatch } = useTestActions();
    console.log(state);


    return(
        <>
            <Row className="mb-3">
                <h5>Email: {state.email} </h5>
                <h5>First Name: {state.firstName} </h5>
                <Button className="btn btn-success mb-3" type="button" onClick={() => {
                    dispatch({
                        type: testAction.CHANGE_EMAIL,
                        payload: "ppetrovic@singidunum.ac.rs"
                    });
                }}>
                    Change Email
                </Button>
                <Button className="btn btn-success" type="button" onClick={() => {
                    dispatch({
                        type: testAction.CHANGE_FIRST_NAME,
                        payload: "Petar"
                    });
                }}>
                    Change First Name
                </Button>
            </Row>

            <Row className="mb-3">
                <Col md={6}>
                    <input type="text" className="form-control" placeholder="First Name" {...register("firstName", {
                        required: "First Name is required!",
                        maxLength: 50,
                        minLength: 3,
                    })} />
                    {errors && errors.firstName && (
                        <span className="text-danger">{errors.firstName.message}</span>
                    )}
                </Col>

                <Col md={6}>
                    <input type="text" className="form-control" placeholder="Last Name" {...register("lastName", {
                        required: "Last Name is required!",
                        maxLength: 50,
                        minLength: 3,
                    })} />
                    {errors && errors.lastName && (
                        <span className="text-danger">{errors.lastName.message}</span>
                    )}
                </Col>
            </Row>

            <Row className="mb-3">
                <Col md={6}>
                    <input type="email" className="form-control" placeholder="Email" {...register("email", {
                        required: "Email is required!",
                    })}/>
                    {errors && errors.email && (
                        <span className="text-danger">{errors.email.message}</span>
                    )}
                </Col>

                <Col md={6}>
                    <input type="text" className="form-control" placeholder="Contact number" {...register("contactNumber", {
                        required: "Contact number is required!",
                        maxLength: {value: 13, message: "Max 13 digits"},
                        minLength: {value: 9, message: "Min 9 digits"},
                        validate: (value) => {
                            if(!/^[0-9]+$/.test(value))
                            {
                                return "You can only enter valid numbers";
                            }
                        }
                    })}/>
                    {errors && errors.contactNumber && (
                        <span className="text-danger">{errors.contactNumber.message}</span>
                    )}
                </Col>
            </Row>
            <Row className="mb-3">
                <Col md={12}>
                    <input type="text" className="form-control" placeholder="Address" {...register("address")}/>
                </Col>
            </Row>

            <Row className="mb-3">
                <Col md={12}>
                    <input type="password" className="form-control" placeholder="Password" {...register("password", {
                        required: "Password is required!",
                        minLength: {value: 6, message: "Min 6 characters"},
                    })}/>
                    {errors.password && <span className="text-danger">{errors.password.message}</span>}
                </Col>
            </Row>

            <Row>
                <Col md="12">
                    <Button className="btn btn-primary" type="button" onClick={() => {
                        handleSubmit(async (data) => {
                            try {
                                await post("/user/create-user-body", data);
                                reset();
                                alert("Korisnik je kreiran!");
                            } catch (err) {
                                console.error(err.response?.data);
                                alert("Kreiranje nije uspelo!");
                            }
                        })();
                    }}>
                        Submit
                    </Button>
                </Col>
            </Row>
        </>
    );
}