function Signin() {
    return (

        <div className="w-150 h-150 bg-gray-900 flex flex-col px-4 py-6 rounded-3xl">
            <h1 className="text-pink-400 text-center text-5xl mt-10 mb-10 font-bold font-serif">You need to sign in</h1>
            <p className="text-white mb-2">Username:</p>
            <input type="text" placeholder="Username" className="placeholder-white w-full p-3 rounded-lg bg-gray-800 text-white outline-none mb-5"></input>
            <p className="text-white mb-2">Password:</p>
            <input type="password" placeholder="Password" className="placeholder-white w-full p-3 rounded-lg bg-gray-800 text-white outline-none mb-5"></input>
            <button className="w-30 h-12 bg-pink-500 mr-auto ml-auto mb-3 border-none rounded-3xl hover:bg-pink-600 active:bg-pink-700">Sign in!!!</button>
            <Link to="Forgot password" >
                <p className="text-pink-600 text-center mb-3">Forgot password?</p>
            </Link>
            <p className="text-white text-center">If you don't have account!!!<a href="Sign up" className="text-pink-600">Sign up here!!!</a></p>

        </div>

    )
}
export default Signin;