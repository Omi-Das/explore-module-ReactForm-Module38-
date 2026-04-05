import { useState } from "react";

const useInputField = (initialValue) => {
    const [value, setValue] = useState(initialValue);
    const handleChange = (e) => {
        setValue(e.target.value);
    }
    return [value, handleChange];
}
export default useInputField;