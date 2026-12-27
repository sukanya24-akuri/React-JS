const Contact =()=>{
return(
    <div className="m-4 p-5 font-bold text-2xl">
        <h1>Contact Page</h1>
        <form>
            <input className="m-2 p-2 border border-black " placeholder="name" type="text"></input>
            <input className="m-2 p-2 border border-black " placeholder="message" type="text"></input>
            <button className="m-2 p-2 border border-black rounded-lg bg-slate-600 " type="submit">Submit</button>
        </form>
    </div>
)
}
export default Contact;