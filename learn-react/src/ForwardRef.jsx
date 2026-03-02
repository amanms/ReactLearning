function ForwardRef(props){

    return(
        <div>
            <input type="text" ref={props.ref}></input>
        </div>
    )

}
export default ForwardRef;