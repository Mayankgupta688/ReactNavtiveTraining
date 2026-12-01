import { useStockPrice } from "../hooks/useStockPrice";
export function LowPricedStocks() {
    const [yesBank, yesBankCount, maxCount] = useStockPrice("https://priceapi.moneycontrol.com/pricefeed/nse/equitycash/YB");
    return (
        <div>
            <h1>Low Priced Stocks</h1>
            {(yesBank > 0) && (
                <div>
                    <h2>Yes Bank Stock Price: {yesBank}</h2>
                    <h3>Yes Bank Count: {yesBankCount}</h3>
                    <h3>Max Count: {maxCount}</h3>
                </div>
            )}
        </div>
    );
}