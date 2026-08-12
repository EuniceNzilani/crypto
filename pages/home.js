import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';

// TODO: replace with real data from your backend / price API
const MOCK_PORTFOLIO = {
  balance: 10842.37,
  startingBalance: 10000,
};

const MOCK_MARKET = [
  { id: '1', symbol: 'BTC', name: 'Bitcoin', price: 61234.5, change: 2.34 },
  { id: '2', symbol: 'ETH', name: 'Ethereum', price: 3421.1, change: -1.12 },
  { id: '3', symbol: 'SOL', name: 'Solana', price: 142.87, change: 5.67 },
  { id: '4', symbol: 'BNB', name: 'BNB', price: 574.2, change: 0.42 },
  { id: '5', symbol: 'XRP', name: 'XRP', price: 0.512, change: -0.85 },
];

const QUICK_ACTIONS = [
  { id: 'trade', label: 'Trade', icon: '⇅' },
  { id: 'wallet', label: 'Wallet', icon: '◈' },
  { id: 'learn', label: 'Learn', icon: '✎' },
  { id: 'history', label: 'History', icon: '☰' },
];

export default function HomeScreen({ navigation }) {
  const [portfolio] = useState(MOCK_PORTFOLIO);

  const pnl = portfolio.balance - portfolio.startingBalance;
  const pnlPercent = (pnl / portfolio.startingBalance) * 100;
  const isProfit = pnl >= 0;

  const renderMarketItem = ({ item }) => (
    <TouchableOpacity
      style={styles.marketRow}
      onPress={() => navigation?.navigate('CoinDetail', { symbol: item.symbol })}
    >
      <View style={styles.marketLeft}>
        <View style={styles.coinIcon}>
          <Text style={styles.coinIconText}>{item.symbol[0]}</Text>
        </View>
        <View>
          <Text style={styles.coinSymbol}>{item.symbol}</Text>
          <Text style={styles.coinName}>{item.name}</Text>
        </View>
      </View>
      <View style={styles.marketRight}>
        <Text style={styles.coinPrice}>
          ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </Text>
        <Text style={[styles.coinChange, item.change >= 0 ? styles.gain : styles.loss]}>
          {item.change >= 0 ? '+' : ''}
          {item.change.toFixed(2)}%
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.container}>
      {/* Greeting */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.greeting}>Welcome back 👋</Text>
          <Text style={styles.subGreeting}>Here's how your portfolio is doing</Text>
        </View>
        <TouchableOpacity
          style={styles.avatarButton}
          onPress={() => navigation?.navigate('Profile')}
        >
          <Text style={styles.avatarText}>J</Text>
        </TouchableOpacity>
      </View>

      {/* Portfolio card */}
      <View style={styles.portfolioCard}>
        <Text style={styles.portfolioLabel}>Simulated Portfolio Value</Text>
        <Text style={styles.portfolioBalance}>
          ${portfolio.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </Text>
        <View style={styles.pnlRow}>
          <Text style={[styles.pnlText, isProfit ? styles.gain : styles.loss]}>
            {isProfit ? '+' : ''}${Math.abs(pnl).toFixed(2)} ({isProfit ? '+' : ''}
            {pnlPercent.toFixed(2)}%)
          </Text>
          <Text style={styles.pnlSubtext}>all time</Text>
        </View>
      </View>

      {/* Quick actions */}
      <View style={styles.actionsRow}>
        {QUICK_ACTIONS.map((action) => (
          <TouchableOpacity
            key={action.id}
            style={styles.actionButton}
            onPress={() => navigation?.navigate(action.id)}
          >
            <View style={styles.actionIconCircle}>
              <Text style={styles.actionIcon}>{action.icon}</Text>
            </View>
            <Text style={styles.actionLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Daily lesson / challenge card */}
      <TouchableOpacity
        style={styles.lessonCard}
        onPress={() => navigation?.navigate('LessonDetail', { id: 'daily' })}
      >
        <View style={styles.lessonBadge}>
          <Text style={styles.lessonBadgeText}>TODAY'S LESSON</Text>
        </View>
        <Text style={styles.lessonTitle}>What is a gas fee?</Text>
        <Text style={styles.lessonSubtitle}>
          2 min read · Earn 20 XP
        </Text>
      </TouchableOpacity>

      {/* Market list */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Market</Text>
        <TouchableOpacity onPress={() => navigation?.navigate('Market')}>
          <Text style={styles.sectionLink}>See all</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={MOCK_MARKET}
        renderItem={renderMarketItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#0B0E11' },
  container: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subGreeting: {
    fontSize: 13,
    color: '#8A8F98',
    marginTop: 4,
  },
  avatarButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0B90B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#0B0E11',
    fontWeight: '700',
    fontSize: 16,
  },
  portfolioCard: {
    backgroundColor: '#161A1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#22262B',
  },
  portfolioLabel: {
    fontSize: 13,
    color: '#8A8F98',
    marginBottom: 8,
  },
  portfolioBalance: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  pnlRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pnlText: {
    fontSize: 14,
    fontWeight: '600',
  },
  pnlSubtext: {
    fontSize: 13,
    color: '#8A8F98',
    marginLeft: 8,
  },
  gain: { color: '#0ECB81' },
  loss: { color: '#F6465D' },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  actionIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#161A1E',
    borderWidth: 1,
    borderColor: '#22262B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionIcon: {
    fontSize: 20,
    color: '#F0B90B',
  },
  actionLabel: {
    fontSize: 12,
    color: '#C7CBD1',
    fontWeight: '500',
  },
  lessonCard: {
    backgroundColor: '#1E1B0F',
    borderRadius: 16,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#3A2F0F',
  },
  lessonBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F0B90B',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 10,
  },
  lessonBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0B0E11',
    letterSpacing: 0.5,
  },
  lessonTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  lessonSubtitle: {
    fontSize: 13,
    color: '#B8A968',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionLink: {
    fontSize: 13,
    color: '#F0B90B',
    fontWeight: '600',
  },
  marketRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#161A1E',
  },
  marketLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coinIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#161A1E',
    borderWidth: 1,
    borderColor: '#22262B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  coinIconText: {
    color: '#F0B90B',
    fontWeight: '700',
    fontSize: 14,
  },
  coinSymbol: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  coinName: {
    fontSize: 12,
    color: '#8A8F98',
    marginTop: 2,
  },
  marketRight: {
    alignItems: 'flex-end',
  },
  coinPrice: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  coinChange: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
});