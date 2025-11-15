import React, { useState, useEffect } from 'react';
import { Gift, Tag, Calendar, Users, X } from 'lucide-react';

function Promotions({ token }) {
  const [promos, setPromos] = useState([]);
  const [claimedCode, setClaimedCode] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    fetchPromos();
  }, []);

  const fetchPromos = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/promo', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch promos');
      }
      
      const data = await response.json();
      setPromos(data);
    } catch (err) {
      console.error('Error fetching promos:', err);
      setPromos([]);
    }
  };

  const claimPromo = async (promoId) => {
    try {
      const response = await fetch(`http://localhost:3001/api/promo/claim/${promoId}`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      
      if (response.ok) {
        setClaimedCode(data.code);
        fetchPromos();
      } else {
        setErrorMessage(data.message || 'Failed to claim promo');
      }
    } catch (err) {
      console.error('Error claiming promo:', err);
      setErrorMessage('Error claiming promo. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Game Promotions
        </h2>
        <div className="flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-xl border border-primary/30">
          <Gift className="w-5 h-5 text-primary" />
          <span className="text-sm text-primary font-semibold">{promos.length} Available</span>
        </div>
      </div>

      {/* Success Modal */}
      {claimedCode && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-gradient-to-br from-card to-cardHover p-8 rounded-2xl border border-primary/30 max-w-md w-full shadow-neon animate-in zoom-in-95 duration-200">
            <div className="text-center">
              <div className="inline-block p-4 bg-gradient-to-br from-green-500/20 to-primary/20 rounded-2xl mb-4 animate-float">
                <Gift className="w-12 h-12 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">Promo Claimed!</h3>
              <p className="text-gray-400 mb-6">Your exclusive code:</p>
              <div className="bg-darker/50 border border-primary/30 rounded-xl p-4 mb-6">
                <code className="text-2xl font-bold text-primary tracking-wider">{claimedCode}</code>
              </div>
              <button
                onClick={() => setClaimedCode(null)}
                className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-neon transition-all transform hover:scale-105"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {errorMessage && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-gradient-to-br from-card to-cardHover p-8 rounded-2xl border border-red-500/30 max-w-md w-full shadow-[0_0_40px_rgba(239,68,68,0.3)] animate-in zoom-in-95 duration-200">
            <div className="text-center">
              <div className="inline-block p-4 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl mb-4">
                <X className="w-12 h-12 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-red-400 mb-2">Oops!</h3>
              <p className="text-gray-300 mb-6 text-lg">{errorMessage}</p>
              <button
                onClick={() => setErrorMessage(null)}
                className="w-full py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(239,68,68,0.5)] transition-all transform hover:scale-105"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {promos.length === 0 ? (
        <div className="text-center py-20">
          <div className="inline-block p-6 bg-card/50 rounded-2xl mb-4">
            <Gift className="w-16 h-16 text-gray-600" />
          </div>
          <p className="text-gray-400 text-lg">No promotions available at the moment</p>
          <p className="text-gray-500 text-sm mt-2">Check back later for exclusive offers!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promos.map(promo => (
            <div
              key={promo._id}
              className="bg-gradient-to-br from-card to-cardHover rounded-2xl overflow-hidden border border-primary/20 hover:border-primary/50 transition-all hover:shadow-neon group"
            >
              {promo.imageUrl && (
                <div className="h-40 overflow-hidden">
                  <img
                    src={promo.imageUrl}
                    alt={promo.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              )}
              
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">{promo.title}</h3>
                  <p className="text-gray-400 text-sm">{promo.description}</p>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Tag className="w-4 h-4 text-secondary" />
                  <span className="text-secondary font-semibold">{promo.game}</span>
                </div>

                {promo.maxClaims && (
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-500">Claims</span>
                    </div>
                    <span className="text-gray-400">
                      {promo.currentClaims}/{promo.maxClaims}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => claimPromo(promo._id)}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-neon transition-all transform hover:scale-105"
                >
                  Claim Promo
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Promotions;
