'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, BarChart3, Globe, DollarSign, Activity, BookOpen, Target } from 'lucide-react'

interface MarketData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: string
  sector: string
}

interface NewsItem {
  title: string
  summary: string
  source: string
  time: string
  impact: 'positive' | 'negative' | 'neutral'
}

const mockMarketData: MarketData[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    volume: 45678900,
    marketCap: '2.7T',
    sector: 'Technology'
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 142.56,
    change: -1.23,
    changePercent: -0.86,
    volume: 23456700,
    marketCap: '1.8T',
    sector: 'Technology'
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 378.85,
    change: 4.32,
    changePercent: 1.15,
    volume: 34567800,
    marketCap: '2.8T',
    sector: 'Technology'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 248.50,
    change: -5.20,
    changePercent: -2.05,
    volume: 67890100,
    marketCap: '790B',
    sector: 'Automotive'
  },
  {
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    price: 185.67,
    change: 1.45,
    changePercent: 0.79,
    volume: 12345600,
    marketCap: '550B',
    sector: 'Financial'
  },
  {
    symbol: 'JNJ',
    name: 'Johnson & Johnson',
    price: 162.34,
    change: -0.89,
    changePercent: -0.54,
    volume: 9876540,
    marketCap: '420B',
    sector: 'Healthcare'
  }
]

const mockNews: NewsItem[] = [
  {
    title: 'Federal Reserve Signals Potential Rate Cut in Q2',
    summary: 'The Federal Reserve indicated a possible interest rate reduction in the second quarter, citing economic growth concerns and inflation stabilization.',
    source: 'Financial Times',
    time: '2 hours ago',
    impact: 'positive'
  },
  {
    title: 'Tech Stocks Rally on Strong Earnings Reports',
    summary: 'Major technology companies reported better-than-expected earnings, driving the NASDAQ to new highs.',
    source: 'Reuters',
    time: '4 hours ago',
    impact: 'positive'
  },
  {
    title: 'Energy Sector Faces Headwinds from Oil Price Volatility',
    summary: 'Oil prices continue to fluctuate amid geopolitical tensions, affecting energy sector performance.',
    source: 'Bloomberg',
    time: '6 hours ago',
    impact: 'negative'
  },
  {
    title: 'Healthcare Innovation Drives Biotech Stock Surge',
    summary: 'Breakthrough treatments and FDA approvals are boosting biotech and pharmaceutical stocks.',
    source: 'MarketWatch',
    time: '8 hours ago',
    impact: 'positive'
  }
]

const sectors = ['All', 'Technology', 'Financial', 'Healthcare', 'Automotive', 'Energy']

export default function MarketResearchPage() {
  const [selectedSector, setSelectedSector] = useState('All')
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredData = mockMarketData.filter(stock => {
    const matchesSector = selectedSector === 'All' || stock.sector === selectedSector
    const matchesSearch = stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         stock.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSector && matchesSearch
  })

  const marketIndicators = [
    { name: 'S&P 500', value: '4,567.89', change: '+0.8%', trend: 'up' },
    { name: 'NASDAQ', value: '14,234.56', change: '+1.2%', trend: 'up' },
    { name: 'DOW', value: '34,567.89', change: '+0.5%', trend: 'up' },
    { name: 'VIX', value: '22.5', change: '-2.1%', trend: 'down' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Market Research</h1>
          <p className="text-gray-600">Comprehensive market analysis and research tools</p>
        </motion.div>

        {/* Market Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {marketIndicators.map((indicator, index) => (
            <motion.div
              key={indicator.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-xl p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">{indicator.name}</h3>
                {indicator.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{indicator.value}</p>
              <p className={`text-sm font-medium ${indicator.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {indicator.change}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Market Data */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4 sm:mb-0">Market Data</h2>
                
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Search */}
                  <input
                    type="text"
                    placeholder="Search stocks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  
                  {/* Sector Filter */}
                  <select
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {sectors.map(sector => (
                      <option key={sector} value={sector}>{sector}</option>
                    ))}
                  </select>
                  
                  {/* Timeframe */}
                  <select
                    value={selectedTimeframe}
                    onChange={(e) => setSelectedTimeframe(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="1D">1 Day</option>
                    <option value="1W">1 Week</option>
                    <option value="1M">1 Month</option>
                    <option value="3M">3 Months</option>
                    <option value="1Y">1 Year</option>
                  </select>
                </div>
              </div>

              {/* Stock Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-2 font-semibold text-gray-900">Symbol</th>
                      <th className="text-left py-3 px-2 font-semibold text-gray-900">Name</th>
                      <th className="text-right py-3 px-2 font-semibold text-gray-900">Price</th>
                      <th className="text-right py-3 px-2 font-semibold text-gray-900">Change</th>
                      <th className="text-right py-3 px-2 font-semibold text-gray-900">Volume</th>
                      <th className="text-right py-3 px-2 font-semibold text-gray-900">Market Cap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((stock) => (
                      <motion.tr
                        key={stock.symbol}
                        whileHover={{ backgroundColor: '#f9fafb' }}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-3 px-2">
                          <span className="font-semibold text-gray-900">{stock.symbol}</span>
                        </td>
                        <td className="py-3 px-2">
                          <div>
                            <p className="text-sm text-gray-900">{stock.name}</p>
                            <p className="text-xs text-gray-500">{stock.sector}</p>
                          </div>
                        </td>
                        <td className="py-3 px-2 text-right font-semibold text-gray-900">
                          ${stock.price.toFixed(2)}
                        </td>
                        <td className="py-3 px-2 text-right">
                          <div className={`text-sm font-medium ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
                            <br />
                            <span className="text-xs">
                              ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-2 text-right text-sm text-gray-600">
                          {stock.volume.toLocaleString()}
                        </td>
                        <td className="py-3 px-2 text-right text-sm text-gray-600">
                          {stock.marketCap}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Research Tools */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Research Tools</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-all"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                    <h3 className="font-semibold text-gray-900">Technical Analysis</h3>
                  </div>
                  <p className="text-sm text-gray-600">Advanced charting and technical indicators</p>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-all"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <BookOpen className="w-6 h-6 text-green-600" />
                    <h3 className="font-semibold text-gray-900">Fundamental Analysis</h3>
                  </div>
                  <p className="text-sm text-gray-600">Financial statements and company metrics</p>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-all"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <Target className="w-6 h-6 text-purple-600" />
                    <h3 className="font-semibold text-gray-900">Price Targets</h3>
                  </div>
                  <p className="text-sm text-gray-600">Analyst recommendations and targets</p>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-all"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <Activity className="w-6 h-6 text-orange-600" />
                    <h3 className="font-semibold text-gray-900">Market Sentiment</h3>
                  </div>
                  <p className="text-sm text-gray-600">Social media and news sentiment analysis</p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Market News */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Market News</h3>
              <div className="space-y-4">
                {mockNews.map((news, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 text-sm leading-tight">{news.title}</h4>
                      <div className={`w-2 h-2 rounded-full ml-2 flex-shrink-0 ${
                        news.impact === 'positive' ? 'bg-green-500' :
                        news.impact === 'negative' ? 'bg-red-500' : 'bg-gray-500'
                      }`} />
                    </div>
                    <p className="text-xs text-gray-600 mb-2">{news.summary}</p>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>{news.source}</span>
                      <span>{news.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Sector Performance */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sector Performance</h3>
              <div className="space-y-3">
                {['Technology', 'Healthcare', 'Financial', 'Energy', 'Consumer'].map((sector, index) => (
                  <div key={sector} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{sector}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm font-medium ${
                        index % 2 === 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {index % 2 === 0 ? '+' : ''}{(Math.random() * 4 - 2).toFixed(2)}%
                      </span>
                      {index % 2 === 0 ? (
                        <TrendingUp className="w-3 h-3 text-green-600" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Economic Calendar */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Economic Calendar</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">Fed Interest Rate Decision</p>
                  <p className="text-xs text-gray-600">Today, 2:00 PM EST</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">GDP Growth Rate</p>
                  <p className="text-xs text-gray-600">Tomorrow, 8:30 AM EST</p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">Unemployment Claims</p>
                  <p className="text-xs text-gray-600">Thursday, 8:30 AM EST</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
