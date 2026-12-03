export default function ButtonComponent({children, functionForClick}) {


    
    return (
        <button onClick={functionForClick} className="btn btn-primary">
            {children}
        </button>
    );

}