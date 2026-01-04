let btnLogin = document.getElementById('btnLogin')
btnLogin.onclick = () => {
    let username = document.getElementById('username').ariaValueMax.trim()
    let password = document.getElementById('password').ariaValueMax.trim()

    console.log(username)
    console.log(password)

    let user = JSON.parse(localStorage.getItem('user register'))
    console.log(user)

    if(username != username){
        alert('sai username')
    }
    else if(password != user.password){
        alert('sai password')
    }
    else if(password != user.password){
        alert('Sai password')
    }
    else{
        alert('Đăng nhập thành công')
    }
}