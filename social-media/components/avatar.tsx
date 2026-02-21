import Image from "next/image";

const Avatar = () => {
    return (
        <div>
            <Image src="/images/avatar-jessica.jpeg" alt="Avatar" width={100} height={100} className="rounded-full mx-auto" />
        </div>
    )
}

export default Avatar