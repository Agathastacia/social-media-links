import About from "./about"
import Address from "./address"
import Avatar from "./avatar"
import Name from "./name"

const Details = () => {
    return (
        <>
            <Avatar />
            <div>
                <Name>Stacia Agatha</Name>
                <Address>Surabaya, Indonesia</Address>
            </div>
            <About>I'm a frontend developer and a lifelong learner.</About>
        </>
    )
}

export default Details