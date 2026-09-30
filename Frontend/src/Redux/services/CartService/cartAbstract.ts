


export interface ICartItems{
    id: number;
    cartItemID : number,
    cartID : number,
    productName :string,
    productDescription :string,
    imageURL :string,
    quantity : number,
    size : number,
    totalPrice:number
    unitPrice : number
}

export interface ICart{
    cartID: number,
    UserID: string,
}




  
export interface ICartState {

    cart?: ICart,
    cartItems?:ICartItems[],
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    statusCode?: number,
    successMessage: string|null,
    error: string | null ;
    totalQuantity:number;
    selectCategory:number[] ,
    IsRefreshQuantity : boolean
}
