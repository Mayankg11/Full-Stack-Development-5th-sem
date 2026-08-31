const root = ReactDOM.createRoot(document.getElementById("root"));

const getProductsData = async()=>{
    const re = await fetch("http://dummyjson.com/products");
    const data = await re.json();
    return data.products;
}

const HeaderComponent = ()=>{
    return (<div style={{textAlign:"center"}}>
        <h1>E-Commerece Website</h1>
        </div>)
}

const ProductComponent = ({products})=> {
    return(<div className="prod-container">
        {
            products.map((product)=>
                <div>
                    <img src={product.thumbnail}></img>
                    <h1>{product.title}</h1>
                    <h2>{product.title}</h2>
                </div>
            )
        }
        
    <div> Product-01</div>
    <div> Product-02</div>
    <div> Product-03</div>
    <div> Product-04</div>
    <div> Product-05</div>
    <div> Product-06</div>
</div>)
}

const FooterComponent = ()=>{
    return (<div><h1>Copyright All rights are reserved </h1></div>)
}

const renderFun = async()=>
    {
        let products = await getProductsData();
    const reactElement = <>
       <HeaderComponent/>
       <ProductComponent products = {products}></ProductComponent>
       {FooterComponent()}
</>

root.render(reactElement);

}

renderFun();