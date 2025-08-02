import { useEffect, useReducer, useRef } from "react"



export default function App(){
  const myInput = useRef();


  function reducer(state, action){
    switch(action.type){
      case 'add':
        return [...state, {id: state.length + 1, title: myInput.current.value}]

      case 'delete':
        return state.filter(item => item.id !== action.payload);
    }

  }
    
    
  const [state, dispatch] = useReducer(reducer, [
    {
      id: 1,
      title: 'Samandar'
    },
    {
      id: 2,
      title: 'Jumayev'
    }
  ]);

  function add(){
    if(myInput.current.value !== ''){
      dispatch({type: 'add'});
    }else {
      alert('Nimadir kiriting.!')
    }
  }

  function del(id){
    dispatch({type: 'delete', payload: id})
  }
    
  const clrMyInput = useEffect(() => {
    myInput.current.value = '';
    myInput.current.focus();
  }, [state.length]);


  return <div className="border rounded w-[400px] h-[500px] mx-auto mt-10 shadow shadow-lg flex flex-col">
    <div className="h-[70px] px-7 flex items-center">
      <div className="border w-full rounded-[17px] shadow-xl bg-gray-300 h-[35px] flex items-center justify-center">
        <input onKeyUp={(e) => {
          if(e.key == 'Enter'){
            add()
          }
        }} ref={myInput} type="text" placeholder="Enter something..."  className="flex-1 outline-none text-[14px] h-full px-5"/>
        <button onClick={() => {
          add();
          clrMyInput();
        }} className="cursor-pointer h-full px-5 rounded-[17px] bg-[coral] text-white hover:text-black transition-all duration-250 active:duration-150 active:scale-90">Add</button>
      </div>
    </div>
    <div className="mx-5 px-2 mb-5 flex-1 overflow-auto">
      {state.map(item => {
        return <div key={item.id} className="border rounded-[7px] bg-gray-200 shadow-lg flex items-center h-[35px] mb-2 px-2 justify-between">
          <div className="flex flex-1 gap-1 px-1">
            <b>{item.id}.</b>
            <p>{item.title}</p>
          </div>
          <div className="flex gap-2 h-full items-center">
            <button className="border rounded px-1 text-[12px] bg-green-400 cursor-pointer transition-all duration-250 active:duration-100 active:scale-90">edit</button>
            <button onClick={() => del(item.id)} className="border rounded px-1 text-[12px] bg-red-400 cursor-pointer transition-all duration-250 active:duration-100 active:scale-90">delete</button>
          </div>
        </div>
      })}
    </div>
  </div>
}