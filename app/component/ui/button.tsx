// export default function Buttonsm({ label }: { label: string }) {
//   return (
//     <button
//       className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer"
//     >
//       {label}
//     </button>
//   );
// }

interface ButtonProps {
  label: string;
  variant?: "blue" | "transparent" | "green"; 
}

export default function Button({ label, variant = "blue" }: ButtonProps) {
  // dynamic class based on variant
  const baseClass = " transition-all duration-200 cursor-pointer";
  const variantClass = {
    blue: "px-4 py-3 text-sm font-medium font-dmSans bg-blue-500 text-white ",
    transparent: "bg-gray-500 hover:bg-gray-600",
    green: "px-4 py-3 text-sm font-medium font-dmSans bg-blue-500 text-white",
  };

  return (
    <button className={`${baseClass} ${variantClass[variant]}`}>
      {label}
    </button>
  );
}