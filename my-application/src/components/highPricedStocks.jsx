import { useStockPrice } from "../hooks/useStockPrice";
export function HighPricedStocks() {
    const [pageIndustry, pageCount] = useStockPrice("https://priceapi.moneycontrol.com/pricefeed/nse/equitycash/PI35");
    return (
        <div>
            <h1>High Priced Stocks</h1>
            {(pageIndustry > 0) && (
                <div>
                    <h2>Page Industry Stock Price: {pageIndustry}</h2>
                    <h3>Page Count: {pageCount}</h3>
                </div>
            )}
        </div>
    );
}