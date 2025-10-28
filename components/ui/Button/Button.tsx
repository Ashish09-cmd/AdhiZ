import Link from "next/link"

export const PrimaryButton = ({text="click here"}: Readonly<{text: React.ReactNode}>) => {
    return (<>
        <button className="">
            {text}
        </button>
    </>)
}



export const PrimaryLink = ({children, src, className=''}: Readonly<{children: React.ReactNode, src: string, className?: string}>) => {
    return (<>
        <Link href={src} className={`text-sm font-medium font-dmSans px-6 text-[#25256B]  py-4 border border-[#25256B] ${className}`}>
            {children}
        </Link>
    </>)
}


 
// export const PrimaryTextLink = () => {
//    return(<>
//        <Link href={src} className={``}>
           
//        </Link>
//    </>)
// }