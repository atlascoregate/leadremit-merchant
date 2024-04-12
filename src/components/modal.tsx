import Image from "next/image";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    children: any;
};

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-auto bg-gray-900 bg-opacity-50 flex">
            <div className="relative p-8 bg-white w-6/12 m-auto flex-col flex rounded-lg">
                <button
                    className="absolute top-0 right-0 m-4 text-gray-600 hover:text-gray-800"
                    onClick={onClose}
                >
                    <Image
                        src="/images/cancel-blue.svg"
                        alt="Cancel Image"
                        width="20"
                        height="20"
                        priority
                    />
                </button>
                <div className="p-4">{children}</div>
            </div>
        </div>
    );
};

export default Modal;
