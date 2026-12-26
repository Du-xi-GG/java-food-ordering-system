import { useListActions } from "@/context/listActionContext";
import listAction from "@/core/listAction";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { put } from "@/core/httpClient";
import { Button, Col, Modal, ModalBody, ModalFooter, ModalHeader, Row } from "reactstrap";

export const UpdateUserDialog = ({ isOpen }) => {
    const { state, dispatch } = useListActions();

    const toggle = () => {
        dispatch({ type: listAction.RESET });
    };

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue
    } = useForm({
        mode: "onSubmit",
        defaultValues: state.row
    });

    // populate form when row changes
    useEffect(() => {
        if (state.row) {
            setValue("user_id", state.row.user_id);
            setValue("firstName", state.row.firstName);
            setValue("lastName", state.row.lastName);
            setValue("email", state.row.email);
            setValue("address", state.row.address);
            setValue("contactNumber", state.row.contactNumber);
        }
    }, [state.row, setValue]);

    // submit handler
    const onSubmit = async (data) => {
        try {
            await put(`/user/update-user/${state.row.user_id}`, data);

            toggle(); // zatvori dijalog (RESET)
            dispatch({ type: listAction.RELOAD, payload: true }); // osvezi tabelu

        } catch (err) {
            console.error("Update failed:", err.response?.data);
            alert("Izmena nije uspela!");
        }
    };

    return (
        <Modal isOpen={isOpen} toggle={toggle}>
            <ModalHeader toggle={toggle}>
                Update User
            </ModalHeader>

            <form onSubmit={handleSubmit(onSubmit)}>
                <ModalBody>
                    <Row className="mb-3">

                        <Col md={6}>
                            <input
                                className="form-control"
                                placeholder="First Name"
                                {...register("firstName", {
                                    required: "First Name is required",
                                    minLength: 3,
                                    maxLength: 50
                                })}
                            />
                            {errors.firstName && (
                                <span className="text-danger">
                                    {errors.firstName.message}
                                </span>
                            )}
                        </Col>

                        <Col md={6}>
                            <input
                                className="form-control"
                                placeholder="Last Name"
                                {...register("lastName", {
                                    required: "Last Name is required"
                                })}
                            />
                        </Col>

                        <Col md={6}>
                            <input
                                className="form-control"
                                placeholder="Email"
                                {...register("email", {
                                    required: "Email is required"
                                })}
                            />
                            {errors.email && (
                                <span className="text-danger">
                                    {errors.email.message}
                                </span>
                            )}
                        </Col>

                        <Col md={6}>
                            <input
                                className="form-control"
                                placeholder="Address"
                                {...register("address")}
                            />
                        </Col>

                        <Col md={6}>
                            <input
                                className="form-control"
                                placeholder="Contact number"
                                {...register("contactNumber", {
                                    required: "Contact number is required",
                                    minLength: {value: 9, message: "Min 9 digits"},
                                    maxLength: {value: 13, message: "Max 13 digits"},
                                    validate: (value) =>
                                        /^[0-9]+$/.test(value) || "Only numbers allowed"
                                })}
                            />
                            {errors.contactNumber && (
                                <span className="text-danger">
                                    {errors.contactNumber.message}
                                </span>
                            )}
                        </Col>

                    </Row>
                </ModalBody>

                <ModalFooter>
                    <Button color="success" type="submit">
                        Submit
                    </Button>

                    <Button color="secondary" type="button" onClick={toggle}>
                        Cancel
                    </Button>
                </ModalFooter>
            </form>
        </Modal>
    );
};

export default UpdateUserDialog;