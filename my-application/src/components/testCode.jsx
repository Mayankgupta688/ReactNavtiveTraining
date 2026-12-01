var maxCountMap= useRef(new Map());
 
var maxSum = useMemo(() => {
        if(maxCountMap.current.has(maxCount)) {
            return maxCountMap.current.get(maxCount);
        }
 
        var total = 0;
        for (let i = 0; i < maxCount; ++i) {
            total += i;
        }
        maxCountMap.current.set(maxCount, total);
        return total;
}, [maxCount]);



var saveValue = useRef({});
 
  var sum = useMemo(() => {
    if (maxValue in saveValue.current) {
      return saveValue.current[maxValue];
    }
    var total = 0;
    for(let i =0; i< maxValue; i++ ) {
      total += i
    }
    saveValue.current[maxValue] = total;
 
    return total;
  }, [maxValue])
 