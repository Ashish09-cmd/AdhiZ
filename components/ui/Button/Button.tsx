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
        <Link href={src} className={`border border-gray-900 p-3 ${className}`}>
            {children}
        </Link>
    </>)
}