/*
    V-Chain Dashboard

    Handles:
    1. Dashboard authentication protection
    2. User information
    3. Wallet connection status
    4. MetaMask connection
    5. Logout
*/


/* =====================================================
   CHECK LOGIN
===================================================== */

const isLoggedIn =
    localStorage.getItem("vchainLoggedIn");


if (isLoggedIn !== "true") {

    /*
        User is not authenticated.

        Send them back to login.
    */

    window.location.href = "index.html";

}


/* =====================================================
   GET USER INFORMATION
===================================================== */

const user =
    JSON.parse(
        localStorage.getItem("vchainUser")
    );


const loginMethod =
    localStorage.getItem(
        "vchainLoginMethod"
    );


const walletAddress =
    localStorage.getItem(
        "vchainWallet"
    );


/* =====================================================
   WALLET BUTTON
===================================================== */

const walletButton =
    document.getElementById(
        "dashboardWalletButton"
    );


/* =====================================================
   FORMAT WALLET ADDRESS
===================================================== */

function shortenAddress(address) {

    if (!address) {
        return "";
    }


    if (address.length < 12) {
        return address;
    }


    return (
        address.substring(0, 6) +
        "..." +
        address.substring(
            address.length - 4
        )
    );

}


/* =====================================================
   UPDATE WALLET BUTTON
===================================================== */

function updateWalletButton(address) {

    if (!walletButton) {
        return;
    }


    if (address) {

        /*
            Wallet connected.
        */

        walletButton.innerHTML = `
            <span class="wallet-connected-dot"></span>
            ${shortenAddress(address)}
        `;

        walletButton.classList.add(
            "wallet-connected"
        );

        walletButton.title =
            address;

    }

    else {

        /*
            Wallet not connected.
        */

        walletButton.innerHTML =
            "Connect MetaMask";

        walletButton.classList.remove(
            "wallet-connected"
        );

    }

}


/* =====================================================
   INITIAL WALLET STATUS
===================================================== */

if (walletAddress) {

    updateWalletButton(
        walletAddress
    );

}

else {

    updateWalletButton(null);

}


/* =====================================================
   CONNECT META MASK
===================================================== */

if (walletButton) {

    walletButton.addEventListener(
        "click",
        async function () {

            /*
                If wallet is already connected,
                don't request another connection.
            */

            if (localStorage.getItem("vchainWallet")) {

                return;

            }


            /*
                Check MetaMask.
            */

            if (
                typeof window.ethereum ===
                "undefined"
            ) {

                alert(
                    "MetaMask was not detected. Please install MetaMask first."
                );

                return;

            }


            try {

                /*
                    Request wallet accounts.
                */

                const accounts =
                    await window.ethereum.request({
                        method: "eth_requestAccounts"
                    });


                if (
                    !accounts ||
                    accounts.length === 0
                ) {

                    return;

                }


                const address =
                    accounts[0];


                /*
                    Save wallet address.
                */

                localStorage.setItem(
                    "vchainWallet",
                    address
                );


                /*
                    Mark login method as email + wallet.
                */

                localStorage.setItem(
                    "vchainLoginMethod",
                    "email-wallet"
                );


                /*
                    Update dashboard.
                */

                updateWalletButton(
                    address
                );

                updateWalletStatus(
                    address
                );


                console.log(
                    "Wallet connected:",
                    address
                );

            }

            catch (error) {

                console.error(
                    "MetaMask connection error:",
                    error
                );


                if (
                    error.code === 4001
                ) {

                    alert(
                        "You rejected the MetaMask connection."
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
   DETECT ACCOUNT CHANGES
===================================================== */

if (
    typeof window.ethereum !==
    "undefined"
) {

    window.ethereum.on(
        "accountsChanged",
        function (accounts) {

            /*
                User disconnected or changed
                their MetaMask account.
            */

            if (
                !accounts ||
                accounts.length === 0
            ) {

                localStorage.removeItem(
                    "vchainWallet"
                );

                localStorage.setItem(
                    "vchainLoginMethod",
                    "email"
                );


                updateWalletButton(
                    null
                );

            }

            else {

                const newAddress =
                    accounts[0];


                localStorage.setItem(
                    "vchainWallet",
                    newAddress
                );


                updateWalletButton(
                    newAddress
                );

            }

        }
    );

}


/* =====================================================
   DISPLAY USER NAME
===================================================== */

console.log(
    "Logged in user:",
    user
);


console.log(
    "Login method:",
    loginMethod
);


console.log(
    "Wallet:",
    walletAddress
);

/* =====================================================
   DISPLAY USER NAME
===================================================== */

const userNameElement =
    document.getElementById("userName");


if (userNameElement) {

    const userName =
        localStorage.getItem(
            "vchainUserName"
        );

    if (userName) {

        userNameElement.textContent =
            userName;

    }

}

/* =====================================================
   DISPLAY WALLET STATUS
===================================================== */

const walletStatus =
    document.getElementById(
        "walletStatus"
    );


function updateWalletStatus(address) {

    if (!walletStatus) {
        return;
    }


    if (address) {

        walletStatus.textContent =
            shortenAddress(address);

        walletStatus.classList.add(
            "connected"
        );

    }

    else {

        walletStatus.textContent =
            "Not Connected";

        walletStatus.classList.remove(
            "connected"
        );

    }

}


/* Initial wallet status */

updateWalletStatus(
    localStorage.getItem(
        "vchainWallet"
    )
);

/* =====================================================
   LOGOUT
===================================================== */

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();


            /*
                Remove login session
            */

            localStorage.removeItem(
                "vchainLoggedIn"
            );

            localStorage.removeItem(
                "vchainLoginMethod"
            );

            localStorage.removeItem(
                "vchainUserName"
            );


            /*
                Remove wallet connection
                from our V-Chain prototype session.
            */

            localStorage.removeItem(
                "vchainWallet"
            );


            /*
                Return to Login page.
            */

            window.location.href =
                "index.html";

        }
    );

}