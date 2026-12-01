import { useStockPrice } from "../hooks/useStockPrice";
export function CustomHooks(props) {
    const [nalcoPrice] = useStockPrice("https://priceapi.moneycontrol.com/pricefeed/nse/equitycash/NAC");
    const [sbiPrice] = useStockPrice("https://priceapi.moneycontrol.com/pricefeed/bse/equitycash/SBI");
    return (
        <div>
            <h1>Stock Price is Given Below:</h1>
            {(nalcoPrice > 0 || sbiPrice > 0) && (
                <div>
                    <h2>Nalco Stock Price: {nalcoPrice}</h2>
                    <h2>SBI Stock Price: {sbiPrice}</h2>
                </div>
            )}
        </div>
    );
}