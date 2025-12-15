let tries=3;
function useTry(){
 if(tries>0){
   tries--;
   document.getElementById('tries').innerText=tries;
   if(tries===0){
     alert('Vous avez utilisé vos 3 essais gratuits. Inscription obligatoire.');
     window.location='inscription.html';
   }
 }
}