export interface ITextInputComponentProps {
  control: any,
  type: "text" | "email" | "password" | "number",
  name: string,
  placeholder?: string,
  className?: string,
  errorMessage?: string
}

export const TextInputComponent = ({control,name, type,placeholder, className, errorMessage}: Readonly<ITextInputComponentProps>) => {
  return (<>
    <input
      type={type}
      name={name}
      className={`border border-gray-border-darker bg-[#FDFDFD] px-4 py-3 text-sm text-gray-text-caption font-regular w-full focus:outline-none  ${className}`}
      placeholder={placeholder}
    />
    <span className="text-red-700 text-sm">{errorMessage}</span>
  </>)
}

// Dropdown
export interface IDropdownProps {
  control: any;
  name: string;
  options: {value: string, label: string}[];
  placeholder?: string;
  className?: string;
  errorMessage?: string;
}
export const Dropdown = ({control, name, options, placeholder, className, errorMessage}: Readonly<IDropdownProps>) => {
  return (
    <>
      <select name={name} className={`border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      <span className="text-red-700 text-sm">{errorMessage}</span>
    </>
  );
};

// File upload
export interface IFileUploadProps {
  control: any;
  name: string;
  accept?: string;
  className?: string;
  errorMessage?: string;
}
export const FileUpload = ({control, name, accept, className, errorMessage}: Readonly<IFileUploadProps>) => {
  return (
    <>
      <input type="file" name={name} accept={accept} className={`border border-gray-300 rounded-md p-2 w-full ${className}`} />
      <span className="text-red-700 text-sm">{errorMessage}</span>
    </>
  );
};

// Radio
export interface IRadioProps {
  control: any;
  name: string;
  value: string;
  label?: string;
  className?: string;
  errorMessage?: string;
}
export const Radio = ({control, name, value, label, className, errorMessage}: Readonly<IRadioProps>) => {
  return (
    <>
      <label className={`flex items-center ${className}`}>
        <input type="radio" name={name} value={value} className="mr-2" />
        {label}
      </label>
      <span className="text-red-700 text-sm">{errorMessage}</span>
    </>
  );
};

// Checkbox
export interface ICheckboxProps {
  control: any;
  name: string;
  label?: string;
  className?: string;
  errorMessage?: string;
}
export const Checkbox = ({control, name, label, className, errorMessage}: Readonly<ICheckboxProps>) => {
  return (
    <>
      <label className={`flex items-center ${className}`}>
        <input type="checkbox" name={name} className="mr-2" />
        {label}
      </label>
      <span className="text-red-700 text-sm">{errorMessage}</span>
    </>
  );
};

// Textarea
export interface ITextareaProps {
  control: any;
  name: string;
  placeholder?: string;
  rows?: number;
  className?: string;
  errorMessage?: string;
}
export const Textarea = ({control, name, placeholder, rows = 4, className, errorMessage}: Readonly<ITextareaProps>) => {
  return (
    <>
      <textarea name={name} placeholder={placeholder} rows={rows} className={`border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}></textarea>
      <span className="text-red-700 text-sm">{errorMessage}</span>
    </>
  );
};

// Button
export interface IButtonComponentProps {
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}
export const ButtonComponent = ({type = "button", children, className, onClick}: Readonly<IButtonComponentProps>) => {
  return (
    <button type={type} className={`bg-[#2F2F9E] curosr-pointer text-white px-8 py-3 ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};
