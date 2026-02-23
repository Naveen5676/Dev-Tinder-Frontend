import toast from "react-hot-toast";

const useToast = () => {
  const showSuccess = (message) => {
    toast.success(message, {
      position: "top-center",
      duration: 3000,
    });
  };

  const showError = (message) => {
    toast.error(message, {
      position: "top-center",
      duration: 4000,
    });
  };

  const showWarning = (message) => {
    toast(message, {
      icon: "⚠️",
      position: "top-center",
      duration: 3500,
    });
  };

  return { showSuccess, showError, showWarning };
};

export default useToast;
