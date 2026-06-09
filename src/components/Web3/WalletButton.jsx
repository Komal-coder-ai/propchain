import React, { useState } from 'react';
import { useWeb3 } from '../../context/Web3Context';
import './WalletButton.css';

const WalletButton = () => {
  const { wallet, chainId, balance, connecting, connectWallet, disconnectWallet, switchNetwork, supportedNetworks } = useWeb3();
  const [showMenu, setShowMenu] = useState(false);
  const [showNetworks, setShowNetworks] = useState(false);

  if (!wallet) {
    return (
      <div className="wallet-connect-wrap">
        <button className="btn-connect" onClick={() => setShowMenu(m => !m)} disabled={connecting}>
          {connecting ? <span className="connect-spinner" /> : null}
          {connecting ? 'Connecting…' : 'Connect Wallet'}
        </button>
        {showMenu && !connecting && (
          <div className="wallet-menu">
            <button className="wallet-option" onClick={() => { connectWallet('metamask'); setShowMenu(false); }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" alt="MetaMask" width="24" />
              MetaMask
            </button>
            <button className="wallet-option" onClick={() => { connectWallet('walletconnect'); setShowMenu(false); }}>
              <span className="wc-icon">⟐</span>
              WalletConnect
            </button>
            <button className="wallet-option" onClick={() => { connectWallet('coinbase'); setShowMenu(false); }}>
              <span className="cb-icon">◈</span>
              Coinbase Wallet
            </button>
          </div>
        )}
      </div>
    );
  }

  const network = supportedNetworks[chainId];
  const short = `${wallet.slice(0, 6)}…${wallet.slice(-4)}`;

  return (
    <div className="wallet-info-wrap">
      <div className="network-badge" onClick={() => setShowNetworks(n => !n)}>
        <span className="network-dot" style={{ background: network?.color || '#666' }} />
        {network?.name?.split(' ')[0] || 'Unknown'}
        <span className="chevron">▾</span>
        {showNetworks && (
          <div className="network-menu">
            {Object.entries(supportedNetworks).map(([id, net]) => (
              <button
                key={id}
                className={`network-option ${parseInt(id) === chainId ? 'active' : ''}`}
                onClick={() => { switchNetwork(parseInt(id)); setShowNetworks(false); }}
              >
                <span className="network-dot" style={{ background: net.color }} />
                {net.name}
                {parseInt(id) === chainId && <span className="check">✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="wallet-address-badge" onClick={() => disconnectWallet()}>
        <span className="eth-icon">⬡</span>
        <span className="balance">{balance.toFixed(3)} {network?.symbol || 'ETH'}</span>
        <span className="address">{short}</span>
      </div>
    </div>
  );
};

export default WalletButton;
