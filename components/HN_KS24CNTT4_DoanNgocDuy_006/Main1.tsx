import React, { useEffect, useState } from 'react'
type Error={
  name: string,
  price: string,
  status: string
}
type Bill={
  id: number,
  name: string,
  price: string,
  status: string
}
export default function Main() {
  const [error, setError]=useState<Error>({name: "", price: "", status: ""});
  const [bill, setBill]=useState<Bill>({id: -1, name: "", price: "", status: ""});
  const [billList, setBillList]=useState<Bill[]>(JSON.parse(localStorage.getItem("billList") || "[]"));
  useEffect(()=>{
    localStorage.setItem("billList", JSON.stringify(billList));
  }, [billList])
  const handleChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
    const {value, name}=e.target
    setBill({...bill, [name]: value});
    setError({...error, [name]: ""})
  }
  const handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    e.preventDefault();
    e.preventDefault();
    e.preventDefault();
    e.preventDefault();
    if(bill.name==""){
      setError({...error, name: "Vui long nhap ten chu ho!"});
      return
    }
    if(bill.price==""){
      setError({...error, price: "Vui long nhap so tien!"});
      return
    }
    if(bill.status==""){
      setError({...error, status: "Vui long nhap trang thai!"});
      return
    }
    setBillList([...billList, {id: billList.length==0 ? 1 : billList[billList.length-1].id +1, name: bill.name, price: bill.price, status: bill.status}]);
    setBill({id: -1, name: "", price: "", status: ""})
  }
  const deleteBill=(id: number)=>{
    if(confirm("Xoa hoa don?")){
      const updateList=billList.filter((item) => item.id!=id);
      setBillList(updateList);
    }
  }
  return (
    <div className='h-screen flex justify-center items-center'>
      <div className='w-[1000px] rounded-lg flex flex-col gap-[20px]'>
        <div className='bg-amber-500 h-[60px] w-[100%] rounded-lg flex items-center justify-center'>
          <h1 className='text-center text-white text-[26px]'>Quan Ly Hoa Don Tien Dien</h1>
        </div>
        <div className='w-[100%] rounded-lg border border-[#dadada] shadow-xs p-[20px]'>
          <h3 className='font-bold'> + Them hoa don moi</h3>
          <form action="" onSubmit={handleSubmit} className='flex mt-[15px] gap-[20px]'>
            <div>
              <input onChange={handleChange} value={bill.name} name='name' className='rounded-lg border border-[#dadada] p-[6px]' type="text" placeholder='Ten chu ho'/>
              <p className='text-[15px] text-red-500 ml-[5px] font-semibold'>{error.name}</p>
            </div>
            <div>
              <input onChange={handleChange} value={bill.price} name='price' className='rounded-lg border border-[#dadada] p-[6px]' type="text" placeholder='So tien'/>
              <p className='text-[15px] text-red-500 ml-[5px] font-semibold'>{error.price}</p>
            </div>
            <div>
              <select onChange={handleChange} value={bill.status} name="status" id="" className='rounded-lg border border-[#dadada] p-[7px]'>
                <option value="" disabled hidden>Trang thai thanh toan</option>
                <option value="notYet">Chua thanh toan</option>
                <option value="done">Da thanh toan</option>
              </select>
              <p className='text-[15px] text-red-500 ml-[5px] font-semibold'>{error.status}</p>
            </div>
            <button className='w-[100px] h-[38px] bg-blue-500 rounded-[6px] text-white'>Them</button>
          </form>
        </div>
        <div className='w-[100%] rounded-lg border border-[#dadada] shadow-xs p-[20px]'>
          <h3 className='font-bold'>Danh sach hoa don</h3>
          <table className='border border-collapse w-[100%] mt-[20px] rounded-[5px]'>
            <thead className='bg-gray-100 h-[50px] '>
              <tr>
                <th className='text-left pl-[15px] border border-[#dadada]'>Ten chu ho</th>
                <th className='text-left pl-[15px] border border-[#dadada]'>So tien (VND)</th>
                <th className='text-left pl-[15px] border border-[#dadada]'>Trang thai</th>
                <th className='text-left pl-[15px] border border-[#dadada]'>Hanh dong</th>
              </tr>
            </thead>
            <tbody>
              {billList.map((item, index) =>{
                return <tr key={index} className='h-[70px]'>
                  <td className='text-blue-400 pl-[15px] border border-[#dadada]'>{item.name}</td>
                  <td className='pl-[15px] border border-[#dadada]'>{item.price}</td>
                  <td className='pl-[15px] border border-[#dadada]'> <button className={item.status=="done" ? "rounded-[5px] p-[5px] h-[35px] bg-blue-200 border border-blue-500 text-blue-600" : "rounded-[5px] p-[5px] h-[35px] bg-yellow-200 border border-yellow-500 text-yellow-600"}>{item.status=="done" ? "Da thanh toan" : "Chua thanh toan"}</button></td>
                  <td className='flex justify-start items-center gap-[10px] pl-[15px] border border-[#dadada] h-[70px]'>
                    <button className='border border-blue-600 text-blue-600 w-[50px] h-[30px]'>Sua</button>
                    <button className='border border-red-600 text-red-600 w-[50px] h-[30px]' onClick={()=>deleteBill(item.id)}>Xoa</button>
                  </td>
                </tr>
              })}
            </tbody>
          </table>
        </div>
        <div className='flex gap-[10px] justify-end'>
          <div className='w-[40px] h-[40px] flex justify-center items-center'>&lt;</div>
          <div className='w-[40px] h-[40px] flex justify-center items-center border border-blue-500 rounded-lg'>1</div>
          <div className='w-[40px] h-[40px] flex justify-center items-center'>2</div>
          <div className='w-[40px] h-[40px] flex justify-center items-center'>3</div>
          <div className='w-[40px] h-[40px] flex justify-center items-center'>...</div>
          <div className='w-[40px] h-[40px] flex justify-center items-center'>20</div>
          <div className='w-[40px] h-[40px] flex justify-center items-center'>&gt;</div>
        </div>
      </div>
    </div>
  )
}
