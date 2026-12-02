export default function Text({as, className, children}){
    
    const Tag = as ?? "span"
    
    return(
        <Tag className={className}>{children}</Tag>
    );
}