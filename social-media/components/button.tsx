const Button = ({ children }: { children: React.ReactNode }) => {
    return (
        <button className="bg-gray-700 text-white px-4 py-2 text-bold rounded-lg hover:bg-lime-500 hover:text-black transition-colors">{children}</button>
    )
}

export default Button