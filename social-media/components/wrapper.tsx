const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-black font-sans dark:bg-black">
            <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-black dark:bg-black sm:items-start"><div className="mx-auto flex flex-col w-lg h-fit py-16 px-10 gap-5 bg-zinc-900 rounded-lg">{children}</div></main>
        </div>
    )
}

export default Wrapper