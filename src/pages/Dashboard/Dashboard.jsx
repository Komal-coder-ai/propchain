import React from 'react';
import { useWeb3 } from '../../context/Web3Context';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { wallet, balance, platformBalance, portfolioValue, properties, paymentHistory, calcRewards } = useWeb3();

  const ownedProperties = properties.filter(p => p.sharesOwned > 0);
  const stakedCount = ownedProperties.filter(p => p.isStaked).length;
  const totalRewards = ownedProperties.reduce((s, p) => s + calcRewards(p), 0);
  const totalProperties = ownedProperties.length;

  const recentPayments = paymentHistory.slice(0, 5);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="dash-label">PORTFOLIO</span>
          <h1>Dashboard</h1>
          {wallet ? (
            <p className="wallet-addr">
              <span className="addr-dot" />
              {wallet.slice(0, 10)}…{wallet.slice(-6)}
            </p>
          ) : (
            <p className="connect-cta">Connect your wallet to view your portfolio</p>
          )}
        </div>
      </div>

      {/* Portfolio overview */}
      <div className="dashboard-stats-grid">
        <div className="dash-stat featured">
          <div className="dash-stat__label">Portfolio Value</div>
          <div className="dash-stat__value">{portfolioValue.toFixed(4)} ETH</div>
          <div className="dash-stat__sub">≈ ${(portfolioValue * 3200).toLocaleString('en-US', { maximumFractionDigits: 0 })} USD</div>
        </div>
        <div className="dash-stat">
          <div className="dash-stat__icon eth">⬡</div>
          <div className="dash-stat__label">ETH Balance</div>
          <div className="dash-stat__value">{balance.toFixed(4)}</div>
        </div>
        <div className="dash-stat">
          <div className="dash-stat__icon token">◈</div>
          <div className="dash-stat__label">PROP Tokens</div>
          <div className="dash-stat__value">{platformBalance.toFixed(2)}</div>
        </div>
        <div className="dash-stat">
          <div className="dash-stat__icon reward">◆</div>
          <div className="dash-stat__label">Pending Rewards</div>
          <div className="dash-stat__value reward">{totalRewards.toFixed(4)}</div>
        </div>
        <div className="dash-stat">
          <div className="dash-stat__icon prop">⬟</div>
          <div className="dash-stat__label">Properties Owned</div>
          <div className="dash-stat__value">{totalProperties}</div>
        </div>
        <div className="dash-stat">
          <div className="dash-stat__icon staked">●</div>
          <div className="dash-stat__label">Staked Positions</div>
          <div className="dash-stat__value">{stakedCount}</div>
        </div>
      </div>

      <div className="dashboard-main">
        {/* Holdings */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Your Holdings</h2>
            <Link to="/market" className="section-link">Buy More →</Link>
          </div>
          {ownedProperties.length === 0 ? (
            <div className="empty-holdings">
              <div className="empty-holdings__icon">⬡</div>
              <h3>No holdings yet</h3>
              <p>Buy fractional property NFTs to start building your portfolio.</p>
              <Link to="/market" className="get-started-btn">Explore Market →</Link>
            </div>
          ) : (
            <div className="holdings-list">
              {ownedProperties.map(p => {
                const value = (p.sharesOwned * p.sharePrice).toFixed(4);
                const rewards = calcRewards(p);
                return (
                  <div key={p.id} className="holding-item">
                    <img src={p.image} alt={p.name} />
                    <div className="holding-item__info">
                      <strong>{p.name}</strong>
                      <span>{p.location}</span>
                    </div>
                    <div className="holding-item__shares">
                      <strong>{p.sharesOwned} shares</strong>
                      <span>{value} ETH</span>
                    </div>
                    {p.isStaked && (
                      <div className="holding-staked">
                        <span className="staking-indicator" /> Staking
                        {rewards > 0 && <span className="reward-tiny">+{rewards.toFixed(3)} PROP</span>}
                      </div>
                    )}
                    <div className="holding-apy">
                      <strong>{p.apy}%</strong>
                      <span>APY</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent payments */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Payments</h2>
            <Link to="/rent" className="section-link">Pay Rent →</Link>
          </div>
          {recentPayments.length === 0 ? (
            <div className="no-payments">No payment history yet</div>
          ) : (
            <div className="payments-mini">
              {recentPayments.map(p => (
                <div key={p.id} className="payment-mini">
                  <div className="payment-mini__check">✓</div>
                  <div className="payment-mini__info">
                    <strong>{p.propertyName}</strong>
                    <span>{new Date(p.timestamp).toLocaleDateString()} • {p.months}mo</span>
                  </div>
                  <strong className="payment-mini__amount">-{p.amount.toFixed(4)} ETH</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick links */}
      <div className="quick-links">
        <h2>Quick Actions</h2>
        <div className="quick-links-grid">
          {[
            { to: '/market', icon: '⬡', title: 'NFT Marketplace', desc: 'Buy & sell fractional property shares', color: '#6366f1' },
            { to: '/staking', icon: '◈', title: 'Staking', desc: 'Stake NFTs to earn PROP token yield', color: '#22c55e' },
            { to: '/rent', icon: '🏠', title: 'Rent Payments', desc: 'Pay rent & manage subscriptions', color: '#22c55e' },
            { to: '/dex', icon: '⟐', title: 'DEX Trading', desc: 'Trade shares on the decentralized exchange', color: '#eab308' },
          ].map(link => (
            <Link key={link.to} to={link.to} className="quick-link" style={{ '--link-color': link.color }}>
              <div className="quick-link__icon">{link.icon}</div>
              <div>
                <strong>{link.title}</strong>
                <p>{link.desc}</p>
              </div>
              <span className="quick-link__arrow">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
