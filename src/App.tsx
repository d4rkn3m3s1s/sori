import { Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import { AnimationProvider, useAnimationLevel } from './contexts/AnimationContext'
import { UserProfileProvider } from './contexts/UserProfileContext'
import { DealerProfileProvider } from './contexts/DealerProfileContext'
import { useState, useEffect, lazy, Suspense } from 'react'
import Preloader from './components/ui/Preloader'
import AIAssistantWidget from './components/ui/AIAssistantWidget'

// Lazy load all pages for better code splitting
const LandingPage = lazy(() => import('./pages/LandingPage'))
const DealerLogin = lazy(() => import('./pages/auth/DealerLogin'))
const CustomerLogin = lazy(() => import('./pages/auth/CustomerLogin'))
const DealerRegister = lazy(() => import('./pages/auth/DealerRegister'))
const CustomerRegister = lazy(() => import('./pages/auth/CustomerRegister'))
const DealerDashboard = lazy(() => import('./pages/dashboard/DealerDashboard'))
const CustomerDashboard = lazy(() => import('./pages/dashboard/CustomerDashboard'))
const AdvancedCustomerDashboard = lazy(() => import('./pages/dashboard/AdvancedCustomerDashboard'))
const FeedbackPage = lazy(() => import('./pages/dealer/FeedbackPage'))
const AnalyticsPage = lazy(() => import('./pages/dealer/AnalyticsPage'))
const AIInsightsPage = lazy(() => import('./pages/dealer/AIInsightsPage'))
const BadgesPage = lazy(() => import('./pages/badges/BadgesPage'))
const LeagueSystemPage = lazy(() => import('./pages/badges/LeagueSystemPage'))
const LiveLeaderboardPage = lazy(() => import('./pages/customer/LiveLeaderboardPage'))
const StatsDashboardPage = lazy(() => import('./pages/customer/StatsDashboardPage'))
const DonationPage = lazy(() => import('./pages/customer/DonationPage'))
const SSPGoodnessLeaderboard = lazy(() => import('./pages/customer/SSPGoodnessLeaderboard'))
const CustomerFeedbackPage = lazy(() => import('./pages/customer/FeedbackPage'))
const EnhancedCustomerFeedbackPage = lazy(() => import('./pages/customer/EnhancedFeedbackPage'))
const CustomerAnalyticsPage = lazy(() => import('./pages/customer/AnalyticsPage'))
const EnhancedAnalyticsPage = lazy(() => import('./pages/customer/EnhancedAnalyticsPage'))
const GoalsPage = lazy(() => import('./pages/customer/GoalsPage'))
const ProfileCustomizationPage = lazy(() => import('./pages/customer/ProfileCustomizationPage'))
const RewardStorePage = lazy(() => import('./pages/customer/RewardStorePage'))
const QuestsPage = lazy(() => import('./pages/customer/QuestsPage'))
const ActivityLogPage = lazy(() => import('./pages/customer/ActivityLogPage'))
const EnhancedNotificationsPage = lazy(() => import('./pages/customer/EnhancedNotificationsPage'))
const TrendsPage = lazy(() => import('./pages/customer/TrendsPage'))
const CustomerScannerPage = lazy(() => import('./pages/customer/ScannerPage'))
const CustomerNotificationsPage = lazy(() => import('./pages/customer/NotificationsPage'))
const CustomerSettingsPage = lazy(() => import('./pages/customer/SettingsPage'))
const ReceiptsPage = lazy(() => import('./pages/customer/ReceiptsPage'))
const ReceiptAnalyticsPage = lazy(() => import('./pages/customer/ReceiptAnalyticsPage'))
const RewardPoolPage = lazy(() => import('./pages/customer/RewardPoolPage'))
const SurpriseGiftBoxPage = lazy(() => import('./pages/customer/SurpriseGiftBoxPage'))
const AIAssistantPage = lazy(() => import('./pages/customer/AIAssistantPage'))
const ARBadgeScannerPage = lazy(() => import('./pages/customer/ARBadgeScannerPage'))
const MapExplorerPage = lazy(() => import('./pages/customer/MapExplorerPage'))
const DracarysTestPage = lazy(() => import('./pages/customer/DracarysTestPage'))
const UsersPage = lazy(() => import('./pages/dealer/UsersPage'))
const QRCodesPage = lazy(() => import('./pages/dealer/QRCodesPage'))
const CommentsPage = lazy(() => import('./pages/dealer/CommentsPage'))
const SurveysPage = lazy(() => import('./pages/dealer/SurveysPage'))
const ReportsPage = lazy(() => import('./pages/dealer/ReportsPage'))
const NotificationsPage = lazy(() => import('./pages/dealer/NotificationsPage'))
const SecurityPage = lazy(() => import('./pages/dealer/SecurityPage'))
const SettingsPage = lazy(() => import('./pages/dealer/SettingsPage'))
const StatisticsPage = lazy(() => import('./pages/dealer/StatisticsPage'))
const TeamPage = lazy(() => import('./pages/dealer/TeamPage'))
const CampaignsPage = lazy(() => import('./pages/dealer/CampaignsPage'))
const ProductsPage = lazy(() => import('./pages/dealer/ProductsPage'))
const OrdersPage = lazy(() => import('./pages/dealer/OrdersPage'))
const PaymentsPage = lazy(() => import('./pages/dealer/PaymentsPage'))
const DealerTrendsPage = lazy(() => import('./pages/dealer/TrendsPage'))
const GoalsKPIPage = lazy(() => import('./pages/dealer/GoalsPage'))
const LiveActivityPage = lazy(() => import('./pages/dealer/LiveActivityPage'))
const DataManagementPage = lazy(() => import('./pages/dealer/DataManagementPage'))
const VideoAnalyticsPage = lazy(() => import('./pages/dealer/VideoAnalyticsPage'))
const EmailCampaignsPage = lazy(() => import('./pages/dealer/EmailCampaignsPage'))
const SMSPage = lazy(() => import('./pages/dealer/SMSPage'))
const IntegrationsPage = lazy(() => import('./pages/dealer/IntegrationsPage'))
const SubscriptionPage = lazy(() => import('./pages/dealer/SubscriptionPage'))
const TestDashboard = lazy(() => import('./pages/dashboard/TestDashboard'))
const TestLandingPage = lazy(() => import('./pages/TestLandingPage'))
const TestSurpriseBox = lazy(() => import('./pages/TestSurpriseBox'))
const SurpriseBoxTestPage = lazy(() => import('./pages/dealer/SurpriseBoxTestPage'))
const TestGiftBoxAnimation = lazy(() => import('./pages/TestGiftBoxAnimation'))

function AppInner() {
  const [isLoading, setIsLoading] = useState(true)
  const { isReduced } = useAnimationLevel()
  const location = useLocation()

  // Paths where AI Assistant should be hidden
  const hideAIAssistantPaths = [
    '/',
    '/dealer/login',
    '/dealer/register',
    '/customer/login',
    '/customer/register',
    '/test',
    '/test-landing',
    '/test-surprise-box'
  ]

  const shouldShowAIAssistant = !isLoading && !hideAIAssistantPaths.includes(location.pathname)

  useEffect(() => {
    // Optimized app loading - reduced delay
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000) // Reduced from 2000ms to 1000ms

    return () => clearTimeout(timer)
  }, [])

  const handlePreloaderComplete = () => {
    setIsLoading(false)
  }

  return (
    <>
      <Preloader 
        isLoading={isLoading} 
        onComplete={handlePreloaderComplete}
        duration={1000}
      />
      
      {!isLoading && (
        <MotionConfig reducedMotion={isReduced ? 'always' : 'never'}>
          <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 relative">
            <Suspense fallback={
              <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-qratex-purple border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-300 font-medium">Yükleniyor...</p>
                </div>
              </div>
            }>
              <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dealer/login" element={<DealerLogin />} />
        <Route path="/dealer/register" element={<DealerRegister />} />
        <Route path="/dealer/dashboard" element={<DealerDashboard />} />
        <Route path="/dealer/feedback" element={<FeedbackPage />} />
        <Route path="/dealer/analytics" element={<AnalyticsPage />} />
        <Route path="/dealer/ai-insights" element={<AIInsightsPage />} />
        <Route path="/dealer/users" element={<UsersPage />} />
        <Route path="/dealer/qr-codes" element={<QRCodesPage />} />
        <Route path="/dealer/comments" element={<CommentsPage />} />
        <Route path="/dealer/surveys" element={<SurveysPage />} />
        <Route path="/dealer/reports" element={<ReportsPage />} />
        <Route path="/dealer/notifications" element={<NotificationsPage />} />
        <Route path="/dealer/security" element={<SecurityPage />} />
        <Route path="/dealer/settings" element={<SettingsPage />} />
        <Route path="/dealer/statistics" element={<StatisticsPage />} />
        <Route path="/dealer/team" element={<TeamPage />} />
        <Route path="/dealer/campaigns" element={<CampaignsPage />} />
        <Route path="/dealer/products" element={<ProductsPage />} />
        <Route path="/dealer/orders" element={<OrdersPage />} />
        <Route path="/dealer/payments" element={<PaymentsPage />} />
        <Route path="/dealer/trends" element={<DealerTrendsPage />} />
        <Route path="/dealer/goals" element={<GoalsKPIPage />} />
        <Route path="/dealer/live-activity" element={<LiveActivityPage />} />
        <Route path="/dealer/data-management" element={<DataManagementPage />} />
        <Route path="/dealer/video-analytics" element={<VideoAnalyticsPage />} />
        <Route path="/dealer/email-campaigns" element={<EmailCampaignsPage />} />
        <Route path="/dealer/sms" element={<SMSPage />} />
        <Route path="/dealer/integrations" element={<IntegrationsPage />} />
        <Route path="/dealer/subscription" element={<SubscriptionPage />} />
        <Route path="/customer/login" element={<CustomerLogin />} />
        <Route path="/customer/register" element={<CustomerRegister />} />
        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
        <Route path="/customer/dashboard-v2" element={<AdvancedCustomerDashboard />} />
        <Route path="/customer/feedback" element={<EnhancedCustomerFeedbackPage />} />
        <Route path="/customer/analytics" element={<EnhancedAnalyticsPage />} />
        <Route path="/customer/enhanced-analytics" element={<EnhancedAnalyticsPage />} />
        <Route path="/customer/receipt-analytics" element={<EnhancedAnalyticsPage />} />
        <Route path="/customer/goals" element={<GoalsPage />} />
        <Route path="/customer/profile-customization" element={<ProfileCustomizationPage />} />
        <Route path="/customer/reward-store" element={<RewardPoolPage />} />
        <Route path="/customer/quests" element={<QuestsPage />} />
        <Route path="/quests" element={<QuestsPage />} />
        <Route path="/customer/activity-log" element={<ActivityLogPage />} />
        <Route path="/customer/enhanced-notifications" element={<EnhancedNotificationsPage />} />
        <Route path="/customer/trends" element={<TrendsPage />} />
        <Route path="/customer/scanner" element={<CustomerScannerPage />} />
        <Route path="/customer/notifications" element={<CustomerNotificationsPage />} />
        <Route path="/customer/settings" element={<CustomerSettingsPage />} />
        <Route path="/customer/receipts" element={<ReceiptsPage />} />
        <Route path="/customer/receipt-analytics" element={<ReceiptAnalyticsPage />} />
        <Route path="/customer/reward-pool" element={<RewardPoolPage />} />
        <Route path="/customer/surprise-gifts" element={<SurpriseGiftBoxPage />} />
        <Route path="/customer/ai-assistant" element={<AIAssistantPage />} />
        <Route path="/customer/ar-scanner" element={<ARBadgeScannerPage />} />
        <Route path="/customer/map-explorer" element={<MapExplorerPage />} />
        <Route path="/customer/dracarys-test" element={<DracarysTestPage />} />
        <Route path="/customer/badges" element={<BadgesPage />} />
        <Route path="/customer/leaderboard" element={<LiveLeaderboardPage />} />
        <Route path="/customer/live-leaderboard" element={<LiveLeaderboardPage />} />
        <Route path="/customer/stats-dashboard" element={<StatsDashboardPage />} />
        <Route path="/customer/donations" element={<DonationPage />} />
        <Route path="/customer/ssp-leaderboard" element={<SSPGoodnessLeaderboard />} />
              <Route path="/customer/league" element={<LeagueSystemPage />} />
              <Route path="/test" element={<TestDashboard />} />
              <Route path="/test-landing" element={<TestLandingPage />} />
              <Route path="/test-surprise-box" element={<TestSurpriseBox />} />
              <Route path="/test-gift-animation" element={<TestGiftBoxAnimation />} />
              <Route path="/dealer/surprise-box-test" element={<SurpriseBoxTestPage />} />
              </Routes>
            </Suspense>
            
            {/* AI Assistant Widget - Show on all pages except login/register/landing */}
            {shouldShowAIAssistant && <AIAssistantWidget />}
          </div>
        </MotionConfig>
      )}
    </>
  )
}

function App() {
  return (
    <AnimationProvider>
      <UserProfileProvider>
        <DealerProfileProvider>
          <AppInner />
        </DealerProfileProvider>
      </UserProfileProvider>
    </AnimationProvider>
  )
}

export default App
