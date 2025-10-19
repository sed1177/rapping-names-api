document.querySelector('button').addEventListener('click', getRapper)

function getRapper(){
    const rapper = document.querySelector('input').value

    if(rapper === ''){
        alert('ENTER A RAPPER NAME PLEASE! WHY YOU LEAVE IT EMPTY?')
    }
    const url = `/api/${rapper}`
    fetch(url)
    .then(res => res.json())
    .then(data => {
        console.log(data)
        document.querySelector('#govName').innerText = data.birthName
        document.querySelector('#age').innerText = data.age
        document.querySelector('#birthPlace').innerText = data.birthLocation
    })
}
