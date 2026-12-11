export default function GoogleIcon({ icon, className, onClick }: { icon: string, className?: string, onClick?: () => void }) {

    return (

        <span className={`material-symbols-outlined ${className}`} onClick={onClick}>{ icon }</span>

    )

}