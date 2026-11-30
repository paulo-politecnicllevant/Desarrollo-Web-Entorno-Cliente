const usuaris = getUsers()
    .then(usuaris=>{
        console.log("Usuaris app", usuaris)
        pintarTaulaUsuaris(usuaris);
})