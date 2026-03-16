import { useState } from "react";

const useInputField = (defaultValue) =>{

const [fieldValue,setFieldValue] = useState(defaultValue);

const handleFieldOnChenge = e =>{
    setFieldValue(e.target.value);
}

return [fieldValue,handleFieldOnChenge];

}

export default useInputField;