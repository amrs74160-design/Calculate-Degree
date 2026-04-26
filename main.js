let sub1 = document.getElementById('sub1');
let sub2 = document.getElementById('sub2');
let sub3 = document.getElementById('sub3');
let sub4 = document.getElementById('sub4');
let sub5 = document.getElementById('sub5');
let calulate = document.getElementById('calulate');
let mark = document.getElementById('Mark');
let Appreciation = document.getElementById('Appreciation');
let h3 = document.getElementsByTagName('h3')[0];
calulate.onclick = function()
{
    let sub = (Number(sub1.value) + Number(sub2.value) + Number(sub3.value) + Number(sub4.value) + Number(sub5.value));
    // mark.innerHTML = `${sub}  / 500`;
    h3.innerHTML = `The Mark Is : ${sub}  / 500`
    nnn();
    clearData();
}
function clearData()
{
    sub1.value = '';
    sub2.value = '';
    sub3.value = '';
    sub4.value = '';
    sub5.value = '';
    
}
function nnn()
{
    let sub = (Number(sub1.value) + Number(sub2.value) + Number(sub3.value) + Number(sub4.value) + Number(sub5.value));
    if (sub > 450)
    {
        Appreciation.innerHTML = "Excellent !";
    }
    else if (sub > 400)
    {
        Appreciation.innerHTML = "Very Good";
    }
    else if (sub > 350)
    {
        Appreciation.innerHTML = "Good";
    }
    else if (sub > 280)
    {
        Appreciation.innerHTML = "acceptable";
    }
    else
    {
        Appreciation.innerHTML = "Failed";
    }
}