function inserirDisplay(data){ //data puxa os dados ou seja o value do elemento
    document.getElementById('display').innerHTML += data;

}

function limparDisplay(){
            document.getElementById('display').innerHTML = '';
        }

function calcular(){
    let resultado = document.getElementById('display');
    if (resultado){
        document.getElementById('display').innerHTML = eval(resultado.textContent);
    }
}