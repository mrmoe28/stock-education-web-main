'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, PieChart, BarChart3, Target, DollarSign, Calendar, AlertCircle } from 'lucide-react'

interface PortfolioHolding {
  symbol: string
  name: string
  shares: number
  avgCost: number
  currentPrice: number
  totalValue: number
  gainLoss: number
  gainLossPercent: number
  weight: number
  sector: string
}

interface PerformanceMetric {
  period: string
  return: number
  benchmark: number
  alpha: number
  beta: number
  sharpe: number
  maxDrawdown: number
}

const mockHoldings: PortfolioHolding[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    shares: 50,
    avgCost: 165.20,
    currentPrice: 175.43,
    totalValue: 8771.50,
    gainLoss: 511.50,
    gainLossPercent: 6.19,
    weight: 35.2,
    sector: 'Technology'
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    shares: 25,
    avgCost: 145.80,
    currentPrice: 142.56,
    totalValue: 3564.00,
    gainLoss: -81.00,
    gainLossPercent: -2.22,
    weight: 14.3,
    sector: 'Technology'
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    shares: 30,
    avgCost: 360.45,
    currentPrice: 378.85,
    totalValue: 11365.50,
    gainLoss: 552.00,
    gainLossPercent: 5.10,
    weight: 45.6,
    sector: 'Technology'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    shares: 15,
    avgCost: 280.30,
    currentPrice: 248.50,
    totalValue: 3727.50,
    gainLoss: -477.00,
    gainLossPercent: -11.35,
    weight: 15.0,
    sector: 'Automotive'
  }
]

const mockPerformance: PerformanceMetric[] = [
  { period: '1D', return: 0.8, benchmark: 0.5, alpha: 0.3, beta: 1.1, sharpe: 1.2, maxDrawdown: -2.1 },
  { period: '1W', return: 2.3, benchmark: 1.8, alpha: 0.5, beta: 1.1, sharpe: 1.4, maxDrawdown: -3.2 },
  { period: '1M', return: 5.7, benchmark: 4.2, alpha: 1.5, beta: 1.1, sharpe: 1.6, maxDrawdown: -5.8 },
  { period: '3M', return: 12.4, benchmark: 9.8, alpha: 2.6, beta: 1.1, sharpe: 1.8, maxDrawdown: -8.2 },
  { period: '1Y', return: 18.9, benchmark: 15.3, alpha: 3.6, beta: 1.1, sharpe: 2.1, maxDrawdown: -12.5 }
]

const sectorAllocation = [
  { sector: 'Technology', percentage: 95.1, value: 23699.00, color: 'bg-blue-500' },
  { sector: 'Automotive', percentage: 15.0, value: 3727.50, color: 'bg-red-500' }
]

export default function PortfolioAnalysisPage() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1M')
  const [viewMode, setViewMode] = useState<'holdings' | 'performance' | 'allocation'>('holdings')

  const totalPortfolioValue = mockHoldings.reduce((sum, holding) => sum + holding.totalValue, 0)
  const totalGainLoss = mockHoldings.reduce((sum, holding) => sum + holding.gainLoss, 0)
  const totalGainLossPercent = (totalGainLoss / (totalPortfolioValue - totalGainLoss)) * 100

  const currentPerformance = mockPerformance.find(p => p.period === selectedTimeframe) || mockPerformance[2]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Portfolio Analysis</h1>
          <p className="text-gray-600">Comprehensive analysis of your investment portfolio</p>
        </motion.div>

        {/* Portfolio Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Value</h3>
              <DollarSign className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900">${totalPortfolioValue.toLocaleString()}</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Gain/Loss</h3>
              {totalGainLoss >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
            </div>
            <p className={`text-3xl font-bold ${totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalGainLoss >= 0 ? '+' : ''}${totalGainLoss.toLocaleString()}
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Return</h3>
              <BarChart3 className="w-5 h-5 text-gray-400" />
            </div>
            <p className={`text-3xl font-bold ${totalGainLossPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalGainLossPercent >= 0 ? '+' : ''}{totalGainLossPercent.toFixed(2)}%
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Holdings</h3>
              <PieChart className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{mockHoldings.length}</p>
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-6 mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* View Mode Tabs */}
            <div className="flex space-x-2">
              <button
                onClick={() => setViewMode('holdings')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  viewMode === 'holdings'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Holdings
              </button>
              <button
                onClick={() => setViewMode('performance')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  viewMode === 'performance'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Performance
              </button>
              <button
                onClick={() => setViewMode('allocation')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  viewMode === 'allocation'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Allocation
              </button>
            </div>

            {/* Timeframe Selector */}
            <div className="flex space-x-2">
              {['1D', '1W', '1M', '3M', '1Y'].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedTimeframe(period)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedTimeframe === period
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Content Based on View Mode */}
        {viewMode === 'holdings' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Portfolio Holdings</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 font-semibold text-gray-900">Symbol</th>
                    <th className="text-left py-3 px-2 font-semibold text-gray-900">Name</th>
                    <th className="text-right py-3 px-2 font-semibold text-gray-900">Shares</th>
                    <th className="text-right py-3 px-2 font-semibold text-gray-900">Avg Cost</th>
                    <th className="text-right py-3 px-2 font-semibold text-gray-900">Current Price</th>
                    <th className="text-right py-3 px-2 font-semibold text-gray-900">Total Value</th>
                    <th className="text-right py-3 px-2 font-semibold text-gray-900">Gain/Loss</th>
                    <th className="text-right py-3 px-2 font-semibold text-gray-900">Weight</th>
                  </tr>
                </thead>
                <tbody>
                  {mockHoldings.map((holding) => (
                    <motion.tr
                      key={holding.symbol}
                      whileHover={{ backgroundColor: '#f9fafb' }}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-2">
                        <span className="font-semibold text-gray-900">{holding.symbol}</span>
                      </td>
                      <td className="py-3 px-2">
                        <div>
                          <p className="text-sm text-gray-900">{holding.name}</p>
                          <p className="text-xs text-gray-500">{holding.sector}</p>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-right text-sm text-gray-600">
                        {holding.shares}
                      </td>
                      <td className="py-3 px-2 text-right text-sm text-gray-600">
                        ${holding.avgCost.toFixed(2)}
                      </td>
                      <td className="py-3 px-2 text-right font-semibold text-gray-900">
                        ${holding.currentPrice.toFixed(2)}
                      </td>
                      <td className="py-3 px-2 text-right font-semibold text-gray-900">
                        ${holding.totalValue.toFixed(2)}
                      </td>
                      <td className="py-3 px-2 text-right">
                        <div className={`text-sm font-medium ${holding.gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {holding.gainLoss >= 0 ? '+' : ''}${holding.gainLoss.toFixed(2)}
                          <br />
                          <span className="text-xs">
                            ({holding.gainLossPercent >= 0 ? '+' : ''}{holding.gainLossPercent.toFixed(2)}%)
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-right text-sm text-gray-600">
                        {holding.weight.toFixed(1)}%
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {viewMode === 'performance' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Performance Metrics */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Performance Metrics ({selectedTimeframe})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Portfolio Return</h3>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-green-600">
                    {currentPerformance.return >= 0 ? '+' : ''}{currentPerformance.return.toFixed(2)}%
                  </p>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Benchmark Return</h3>
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                  </div>
                  <p className="text-2xl font-bold text-blue-600">
                    {currentPerformance.benchmark >= 0 ? '+' : ''}{currentPerformance.benchmark.toFixed(2)}%
                  </p>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Alpha</h3>
                    <Target className="w-4 h-4 text-purple-600" />
                  </div>
                  <p className="text-2xl font-bold text-purple-600">
                    {currentPerformance.alpha >= 0 ? '+' : ''}{currentPerformance.alpha.toFixed(2)}%
                  </p>
                </div>
                
                <div className="p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Beta</h3>
                    <BarChart3 className="w-4 h-4 text-orange-600" />
                  </div>
                  <p className="text-2xl font-bold text-orange-600">
                    {currentPerformance.beta.toFixed(2)}
                  </p>
                </div>
                
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Sharpe Ratio</h3>
                    <TrendingUp className="w-4 h-4 text-indigo-600" />
                  </div>
                  <p className="text-2xl font-bold text-indigo-600">
                    {currentPerformance.sharpe.toFixed(2)}
                  </p>
                </div>
                
                <div className="p-4 bg-red-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Max Drawdown</h3>
                    <TrendingDown className="w-4 h-4 text-red-600" />
                  </div>
                  <p className="text-2xl font-bold text-red-600">
                    {currentPerformance.maxDrawdown.toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Performance Comparison Chart Placeholder */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Performance vs Benchmark</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Performance chart would be displayed here</p>
              </div>
            </div>
          </motion.div>
        )}

        {viewMode === 'allocation' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Sector Allocation */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Sector Allocation</h2>
              <div className="space-y-4">
                {sectorAllocation.map((sector) => (
                  <div key={sector.sector} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{sector.sector}</span>
                      <span className="text-sm text-gray-600">
                        {sector.percentage.toFixed(1)}% (${sector.value.toLocaleString()})
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${sector.color}`}
                        style={{ width: `${sector.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Diversification Analysis */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Diversification Analysis</h3>
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    <h4 className="font-medium text-yellow-800">High Concentration Risk</h4>
                  </div>
                  <p className="text-sm text-yellow-700">
                    Your portfolio is heavily concentrated in the Technology sector (95.1%). 
                    Consider diversifying across different sectors to reduce risk.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Recommended Actions</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Add healthcare stocks</li>
                      <li>• Consider financial sector</li>
                      <li>• Include consumer staples</li>
                      <li>• Add international exposure</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Risk Metrics</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div className="flex justify-between">
                        <span>Portfolio Beta:</span>
                        <span className="font-medium">1.1</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Correlation:</span>
                        <span className="font-medium">0.85</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Volatility:</span>
                        <span className="font-medium">18.2%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
