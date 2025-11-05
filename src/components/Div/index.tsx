const Div: React.FC<{className?: string, children: React.ReactNode, id?: string}> = ({className, children, id}) => {
    return (
        <div className={className} id={id}>
            {children}
        </div>
    )
}

export default Div