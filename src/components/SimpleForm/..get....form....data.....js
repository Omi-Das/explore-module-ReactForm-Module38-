// Function to get form data
// 1.e.target.[name of the input field].value
// 2.use form action and formData in the action handler . formData.get('name of the input field')
// 3.controlled component. use state on change of the field.Used to dynaminically handle error(a little disadvantage is that it will re-render the component on every change(overload))=> one per each field
// different version of 3rd method handle all controlled field on one state object 
//  const [formData, setFormData] = useState({email:'', password:''})
// Uncontrolled component is faster than controlled component because it does not re-render the component on every change. But it is not recommended to use uncontrolled component because it is not easy to handle error and it is not easy to get the form data. Controlled component is recommended to use because it is easy to handle error and it is easy to get the form data.
// eta direct react er sathe kono control kore na
// 4. uncontrolled using useRef
// 5. custom hook for controlled component. useInputField.jsx