document.getElementById('btn-upload-title')
    .addEventListener('click', function () {
        // console.log('button click')
        const pageTitleElement = document.getElementById('page-title');
        console.log(pageTitleElement);
    }

    )
document.getElementById('btn-login')
    .addEventListener('click', function () {
        const userINfoEI = document.getElementById('user-info');
        userINfoEI.innerText = 'Uesr Login Successfully'
    });

document.getElementById('btn-subcribe')
    .addEventListener('click', function () {
        const alluserlogin = document.getElementById('not-user');
        alluserlogin.innerText = 'User Subcribe Successfully'
    });