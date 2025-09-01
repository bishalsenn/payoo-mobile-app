/** Problem -03 ( Medicine Planner ) */
var lastDay = 9;

for( var i =1; i <= lastDay; i++ ){
    if (i % 3 ===0) {
        console.log(i, "- medicine");
        continue;
    }
    console.log(i,"- rest");
    
}
