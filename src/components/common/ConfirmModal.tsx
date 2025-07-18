import React from "react";
import { Modal } from "antd";

type ConfirmModalProps = {
    visible: boolean;
    title?: string;
    content?: React.ReactNode;
    okText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
};

const ConfirmModal: React.FC<ConfirmModalProps> = ({
                                                       visible,
                                                       title = "Confirm",
                                                       content = "Are you sure?",
                                                       okText = "Yes",
                                                       cancelText = "No",
                                                       onConfirm,
                                                       onCancel,
                                                   }) => (
    <Modal
        centered
        open={visible}
        title={title}
        okText={okText}
        cancelText={cancelText}
        onOk={onConfirm}
        onCancel={onCancel}
        destroyOnHidden
    >
        {content}
    </Modal>
);

export default ConfirmModal;
