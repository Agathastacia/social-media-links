const About = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <p className="text-white text-center italic">{children}</p>
        </div>
    )
}

export default About