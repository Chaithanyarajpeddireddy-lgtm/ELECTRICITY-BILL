function caclunits(){
   let units= parseInt(document.getElementById(units).value);
   let bill=0;

   if (units<=100){
    bill=units*5;
   }
   else if(101<units<=200){
    bill= (100*5)+(units-100)*7;
   }
   else if(units>=201){
    bill= (100*5)+(100*7)+(units-200)*10;
   }

   d
   

}