'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingDown, DollarSign, BarChart3, AlertTriangle } from 'lucide-react'

interface Holding {
  symbol: string
  name: string
  shares: number
  avgCost: number
  currentPrice: number
  totalValue: number
  gainLoss: number
  gainLossPercent: number
}

const mockHoldings: Holding[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    shares: 50,
    avgCost: 165.20,
    currentPrice: 175.43,
    totalValue: 8771.50,
    gainLoss: 511.50,
    gainLossPercent: 6.19
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    shares: 25,
    avgCost: 145.80,
    currentPrice: 142.56,
    totalValue: 3564.00,
    gainLoss: -81.00,
    gainLossPercent: -2.22
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    shares: 30,
    avgCost: 360.45,
    currentPrice: 378.85,
    totalValue: 11365.50,
    gainLoss: 552.00,
    gainLossPercent: 5.10
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    shares: 15,
    avgCost: 280.30,
    currentPrice: 248.50,
    totalValue: 3727.50,
    gainLoss: -477.00,
    gainLossPercent: -11.35
  }
]

export default function SellHoldingsPage() {
  const [selectedHolding, setSelectedHolding] = useState<Holding | null>(null)
  const [sellQuantity, setSellQuantity] = useState('')
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market')
  const [limitPrice, setLimitPrice] = useState('')
  const [showAllHoldings, setShowAllHoldings] = useState(false)

  const totalPortfolioValue = mockHoldings.reduce((sum, holding) => sum + holding.totalValue, 0)
  const totalGainLoss = mockHoldings.reduce((sum, holding) => sum + holding.gainLoss, 0)
  const totalGainLossPercent = (totalGainLoss / (totalPortfolioValue - totalGainLoss)) * 100

  const handleSellStock = () => {
    if (!selectedHolding || !sellQuantity) return
    
    const sharesToSell = parseInt(sellQuantity)
    if (sharesToSell > selectedHolding.shares) {
      alert('Cannot sell more shares than you own')
      return
    }
    
    const sellValue = selectedHolding.currentPrice * sharesToSell
    alert(`Sell order placed: ${sharesToSell} shares of ${selectedHolding.symbol} for $${sellValue.toFixed(2)}`)
  }

  const displayedHoldings = showAllHoldings ? mockHoldings : mockHoldings.slice(0, 3)

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Sell Holdings</h1>
          <p className="text-gray-600">Manage and sell your current stock holdings</p>
        </motion.div>

        {/* Portfolio Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-6 mb-8"
        >
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Portfolio Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Total Value</p>
              <p className="text-3xl font-bold text-gray-900">${totalPortfolioValue.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Total Gain/Loss</p>
              <p className={`text-3xl font-bold ${totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {totalGainLoss >= 0 ? '+' : ''}${totalGainLoss.toLocaleString()}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Total Return</p>
              <p className={`text-3xl font-bold ${totalGainLossPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {totalGainLossPercent >= 0 ? '+' : ''}{totalGainLossPercent.toFixed(2)}%
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Holdings List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">Your Holdings</h2>
                <button
                  onClick={() => setShowAllHoldings(!showAllHoldings)}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  {showAllHoldings ? 'Show Less' : 'Show All'}
                </button>
              </div>
              
              <div className="space-y-4">
                {displayedHoldings.map((holding) => (
                  <motion.div
                    key={holding.symbol}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedHolding?.symbol === holding.symbol
                        ? 'border-red-500 bg-red-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedHolding(holding)}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{holding.symbol}</h3>
                          <span className="text-sm text-gray-600">{holding.name}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Shares: <span className="font-medium">{holding.shares}</span></p>
                            <p className="text-gray-600">Avg Cost: <span className="font-medium">${holding.avgCost.toFixed(2)}</span></p>
                          </div>
                          <div>
                            <p className="text-gray-600">Current Price: <span className="font-medium">${holding.currentPrice.toFixed(2)}</span></p>
                            <p className="text-gray-600">Total Value: <span className="font-medium">${holding.totalValue.toFixed(2)}</span></p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${holding.gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {holding.gainLoss >= 0 ? '+' : ''}${holding.gainLoss.toFixed(2)}
                        </p>
                        <p className={`text-sm ${holding.gainLossPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {holding.gainLossPercent >= 0 ? '+' : ''}{holding.gainLossPercent.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sell Order Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Selected Holding Info */}
            {selectedHolding && (
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Selected Holding</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Symbol:</span>
                    <span className="font-semibold">{selectedHolding.symbol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shares Owned:</span>
                    <span className="font-semibold">{selectedHolding.shares}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg Cost:</span>
                    <span className="font-semibold">${selectedHolding.avgCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current Price:</span>
                    <span className="font-semibold">${selectedHolding.currentPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Gain/Loss:</span>
                    <span className={`font-semibold ${selectedHolding.gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {selectedHolding.gainLoss >= 0 ? '+' : ''}${selectedHolding.gainLoss.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Sell Order Form */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sell Order</h3>
              
              <div className="space-y-4">
                {/* Order Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Order Type</label>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setOrderType('market')}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        orderType === 'market'
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Market
                    </button>
                    <button
                      onClick={() => setOrderType('limit')}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        orderType === 'limit'
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Limit
                    </button>
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity to Sell</label>
                  <input
                    type="number"
                    placeholder="Number of shares"
                    value={sellQuantity}
                    onChange={(e) => setSellQuantity(e.target.value)}
                    max={selectedHolding?.shares}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                  {selectedHolding && (
                    <p className="text-sm text-gray-600 mt-1">
                      Max: {selectedHolding.shares} shares
                    </p>
                  )}
                </div>

                {/* Quick Sell Options */}
                {selectedHolding && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quick Sell</label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => setSellQuantity('1')}
                        className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
                      >
                        1 Share
                      </button>
                      <button
                        onClick={() => setSellQuantity(Math.floor(selectedHolding.shares / 2).toString())}
                        className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
                      >
                        Half
                      </button>
                      <button
                        onClick={() => setSellQuantity(selectedHolding.shares.toString())}
                        className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
                      >
                        All
                      </button>
                    </div>
                  </div>
                )}

                {/* Limit Price */}
                {orderType === 'limit' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Limit Price</label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="Minimum price per share"
                      value={limitPrice}
                      onChange={(e) => setLimitPrice(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                )}

                {/* Order Summary */}
                {selectedHolding && sellQuantity && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Sell Summary</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Shares to sell:</span>
                        <span>{sellQuantity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Price per share:</span>
                        <span>${selectedHolding.currentPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated proceeds:</span>
                        <span>${(selectedHolding.currentPrice * parseInt(sellQuantity || '0')).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Capital gain/loss:</span>
                        <span className={selectedHolding.gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {selectedHolding.gainLoss >= 0 ? '+' : ''}${((selectedHolding.currentPrice - selectedHolding.avgCost) * parseInt(sellQuantity || '0')).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Warning */}
                {selectedHolding && selectedHolding.gainLoss < 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <p className="text-sm text-red-600">
                        You're selling at a loss. Consider your tax implications.
                      </p>
                    </div>
                  </div>
                )}

                {/* Sell Button */}
                <button
                  onClick={handleSellStock}
                  disabled={!selectedHolding || !sellQuantity}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold py-3 px-6 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Sell Stock
                </button>
              </div>
            </div>

            {/* Market Indicators */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Market Indicators</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingDown className="w-4 h-4 text-red-600" />
                    <span className="text-sm text-gray-600">Fear & Greed Index</span>
                  </div>
                  <span className="text-sm font-semibold text-red-600">Fear (25)</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="w-4 h-4 text-orange-600" />
                    <span className="text-sm text-gray-600">VIX</span>
                  </div>
                  <span className="text-sm font-semibold text-orange-600">22.5</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-600">Dollar Index</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-600">103.2</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
