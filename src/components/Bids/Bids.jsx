import React, { use, useState } from 'react';
import { GiSelfLove } from "react-icons/gi";
import { ImCross } from "react-icons/im";
import { MdOutlineDisabledVisible } from "react-icons/md";
import CartItems from '../CartIItems/CartItems';

import { ToastContainer, toast } from 'react-toastify';


const Bids = ({ fetchPromise }) => {
    const bids = use(fetchPromise)
    const [activeButton, setActiveButton] = useState(null)

    const [allItems, setItems] = useState([])

    

  const notify = () => toast('One Item Added!');

  let isActive=null

    
    const handleItems = (item) => {
        
         setActiveButton(item.id)
        
        
        setItems([...allItems, item])
        


       

        notify()
        


    }
    

    const remainingItems=(id)=>{
        const afterDeleteItems=allItems.filter(item=>item.id !==id)


        setItems(afterDeleteItems)

    }

    const totalPrice = allItems.reduce((acc, amount) => acc + amount.currentBidPrice, 0)

        

    // console.log(allItems);
   
    // setClick(!click)


  

    return (
        <div className="container mx-auto flex ">

            <div className="overflow-x-auto w-[60%]">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>

                            <th>Items</th>
                            <th>Cureent Bid </th>
                            <th>Time Left</th>
                            <th>
                                Bid Now

                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {

                            bids.map((bid,index) => (

                                <tr key={bid.id}>

                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img
                                                        srcSet={bid.image}
                                                        alt="Avatar Tailwind CSS Component" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold">{bid.title}</div>

                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        {bid.currentBidPrice}
                                        <br />

                                    </td>
                                    <td>{bid.timeLeft}</td>
                                    <th>
                                       <button disabled={activeButton==index+1?"disabled":""}> <GiSelfLove size={"58px"} key={index} style={{ background:activeButton===index+1 ?"red":"",}}  onClick={() => handleItems(bid) } /></button>


                                        
                                         <ToastContainer />
                                    </th>
                                </tr>







                            ))



                        }


                    </tbody>


                </table>
            </div>



            <div className='w-[40%]'>

                <div className='flex'>
                    <GiSelfLove className='mt-1 text-3xl mr-2 text-red-600' ></GiSelfLove><h1 className='text-3xl'  >Favourite Items</h1>
                </div>


                {
                    allItems.map(item => <CartItems key={item.id} item={item} totalPrice={totalPrice} remainingItems={remainingItems}></CartItems>)
                }




            </div>
        </div>
    );
};

export default Bids;