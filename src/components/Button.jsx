function Button (props){
    return <div>
        <button className="px-12 py-2 bg-red-600 text-2xl text-white rounded-xl hover:bg-red-700 mt-5">{props.btnName}</button>
    </div>
}
export default Button