/*
    V-Chain Authentication Prototype

    IMPORTANT:
    This is FRONTEND-ONLY authentication for the prototype.

    Passwords are stored locally ONLY for demonstration.
    This must NOT be used as production authentication.

    A real application should use a secure backend/authentication
    service and should never store plain-text passwords.
*/


/* =====================================================
   HELPER FUNCTIONS
===================================================== */

function getStoredUser() {

    const storedUser =
        localStorage.getItem("vchainUser");

    if (!storedUser) {
        return null;
    }

    return JSON.parse(storedUser);
}


function saveUser(user) {

    localStorage.setItem(
        "vchainUser",
        JSON.stringify(user)
    );
}


function setLoginState(method, walletAddress = null) {

    localStorage.setItem(
        "vchainLoggedIn",
        "true"
    );

    localStorage.setItem(
        "vchainLoginMethod",
        method
    );

    if (walletAddress) {

        localStorage.setItem(
            "vchainWallet",
            walletAddress
        );

    }

}


function goToDashboard() {

    window.location.href = "dashboard.html";

}


/* =====================================================
   REGISTER
===================================================== */

const registerForm =
    document.getElementById("registerForm");


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document
                    .getElementById("fullName")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("registerEmail")
                    .value
                    .trim()
                    .toLowerCase();


            const phone =
                document
                    .getElementById("phone")
                    .value
                    .trim();


            const password =
                document
                    .getElementById("registerPassword")
                    .value;


            const confirmPassword =
                document
                    .getElementById("confirmPassword")
                    .value;


            const terms =
                document
                    .getElementById("terms")
                    .checked;


            /* -----------------------------------------
               Validate required fields
            ----------------------------------------- */

            if (!name || !email || !phone) {

                alert(
                    "Please complete all required fields."
                );

                return;
            }


            /* -----------------------------------------
               Validate password
            ----------------------------------------- */

            if (password.length < 6) {

                alert(
                    "Password must contain at least 6 characters."
                );

                return;
            }


            if (password !== confirmPassword) {

                alert(
                    "Passwords do not match."
                );

                return;
            }


            /* -----------------------------------------
               Terms
            ----------------------------------------- */

            if (!terms) {

                alert(
                    "Please accept the Terms & Conditions."
                );

                return;
            }


            /* -----------------------------------------
               Check existing account
            ----------------------------------------- */

            const existingUser =
                getStoredUser();


            if (
                existingUser &&
                existingUser.email === email
            ) {

                alert(
                    "An account with this email already exists."
                );

                return;
            }


            /* -----------------------------------------
               Create prototype account
            ----------------------------------------- */

            const user = {

                name: name,

                email: email,

                phone: phone,

                /*
                    Prototype only.

                    NEVER store plain-text passwords
                    like this in a real application.
                */

                password: password

            };


            saveUser(user);


            /* -----------------------------------------
               Registration successful
            ----------------------------------------- */

            alert(
                "Account created successfully!"
            );


            /*
                Send user to Login page.
            */

            window.location.href =
                "index.html";

        }
    );

}


/* =====================================================
   LOGIN
===================================================== */

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim()
                    .toLowerCase();


            const password =
                document
                    .getElementById("password")
                    .value;


            /* -----------------------------------------
               Get registered account
            ----------------------------------------- */

            const user =
                getStoredUser();


            if (!user) {

                alert(
                    "No V-Chain account found. Please create an account first."
                );

                return;
            }


            /* -----------------------------------------
               Check email
            ----------------------------------------- */

            if (email !== user.email) {

                alert(
                    "Incorrect email address."
                );

                return;
            }


            /* -----------------------------------------
               Check password
            ----------------------------------------- */

            if (password !== user.password) {

                alert(
                    "Incorrect password."
                );

                return;
            }


            /* -----------------------------------------
               Login successful
            ----------------------------------------- */

            setLoginState("email");


            /*
                Store display name.
            */

            localStorage.setItem(
                "vchainUserName",
                user.name
            );


            goToDashboard();

        }
    );

}


/* =====================================================
   CONNECT WALLET
===================================================== */

const walletLogin =
    document.getElementById("walletLogin");


if (walletLogin) {

    walletLogin.addEventListener(
        "click",
        async function () {

            /* -----------------------------------------
               Check MetaMask
            ----------------------------------------- */

            if (
                typeof window.ethereum ===
                "undefined"
            ) {

                alert(
                    "MetaMask was not detected. Please install MetaMask and try again."
                );

                return;
            }


            try {

                /* -------------------------------------
                   Request wallet access
                ------------------------------------- */

                const accounts =
                    await window.ethereum.request({
                        method: "eth_requestAccounts"
                    });


                if (
                    !accounts ||
                    accounts.length === 0
                ) {

                    alert(
                        "No wallet account was selected."
                    );

                    return;
                }


                const walletAddress =
                    accounts[0];


                /* -------------------------------------
                   Save wallet session
                ------------------------------------- */

                setLoginState(
                    "wallet",
                    walletAddress
                );


                /* -------------------------------------
                   Go to dashboard
                ------------------------------------- */

                goToDashboard();

            }

            catch (error) {

                console.error(
                    "Wallet connection error:",
                    error
                );


                if (
                    error.code === 4001
                ) {

                    alert(
                        "You rejected the wallet connection request."
                    );

                }

                else {

                    alert(
                        "Unable to connect to MetaMask."
                    );

                }

            }

        }
    );

}


/* =====================================================
   FORGOT PASSWORD
===================================================== */

const forgotPassword =
    document.getElementById(
        "forgotPassword"
    );


if (forgotPassword) {

    forgotPassword.addEventListener(
        "click",
        function (event) {

            event.preventDefault();


            alert(
                "Password recovery will be implemented later."
            );

        }
    );

}