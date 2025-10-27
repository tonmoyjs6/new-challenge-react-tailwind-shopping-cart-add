import React from 'react';
import { ImCross } from "react-icons/im";


const CartItems = ({item,totalPrice,remainingItems}) => {
    

    const {image,bidsCount,currentBidPrice,title}=item
    return (
        <div>
            <div className='mt-5 '>
                    <div className="card card-side bg-base-100 shadow-sm">
                        <figure>
                            <img className='w-12'
                                src={image}
                                alt="Movie" />
                        </figure>
                        <div className="flex justify-center items-center">
                            <div className='ml-2'>
                                <h2 className="card-title ">{title.slice(0,15)}</h2>
                            <div className='flex justify-around'>
                                <p> <span>$</span> {currentBidPrice}</p>
                                <p> Bids: {bidsCount}</p>
                            </div>

                            </div>
                            <div className="card-actions justify-end ml-2">
                                <button className="btn btn-primary" onClick={(e)=>remainingItems(item.id)}><ImCross /></button>
                            </div>

                        </div>
                    </div>
                </div>

                <div>
                    Total Bid AMount:$ {totalPrice}
                </div>
        </div>
    );
};

export default CartItems;