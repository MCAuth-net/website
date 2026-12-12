export default function GoogleIcon({ icon, className, onClick, type = "outlined" }: { icon: string, className?: string, onClick?: () => void, type?: string }) {

    return (

        <span className={`material-symbols-${type} ${className}`} onClick={onClick}>{ icon }</span>

    )

}