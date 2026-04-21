const Services = () => {
   function update(){
      // alert("ou Clicked Me, This is alert for you")
      const serviceCompo = document.getElementById('service-compo');
      serviceCompo.innerText = "Hello I am next compo...";
      
   }

   function counter(num){
      console.log(num * 2)
   }

   return(
      <div className="text-center">
         <h3 className="text-amber-700 font-bold mt-5 mb-4" id="service-compo">Hello This is Service Component</h3>
         <button onClick={update} className="hover:bg-blue-700 text-white font-bold cursor-pointer rounded-full px-5 py-2 bg-amber-400">Click Me</button>
         <br />
         <button onClick={() => counter(5)} className="hover:bg-green-700 text-white font-bold cursor-pointer rounded-full px-5 py-2 bg-red-700 mt-5">Click Counter</button>

      </div>
   )
}
export default Services;