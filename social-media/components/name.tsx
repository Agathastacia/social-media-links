const Name = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <h1 className="font-semibold text-2xl text-white text-center">{children}</h1>
        </div>
    )
}

export default Name