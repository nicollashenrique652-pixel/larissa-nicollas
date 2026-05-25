const [liked,setliked] =useStater(false);
<button onclick={()=>setliked(!liked)}>
    {liked? '❤️' : ']🤍'}
</button>

const {cart,setcart} = usecartate([]);

function addToCart(product) {
   setcar([...cart, product]);
     const filterd =products.filter((item) =>
}
  