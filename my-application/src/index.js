import ReactDOM from 'react-dom/client';
import { CustomHooks } from './components/customHooks';
import { HighPricedStocks } from './components/highPricedStocks';
import { LowPricedStocks } from './components/lowPricedStocks';

ReactDOM.createRoot(document.getElementById('root')).render(
    <>
        <CustomHooks></CustomHooks>
        <HighPricedStocks></HighPricedStocks>
        <LowPricedStocks></LowPricedStocks>
    </>
); 