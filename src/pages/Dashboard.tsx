import React, { useState, useEffect } from 'react';
import {
	Users as UsersIcon,
	Heart,
	MapPin,
	TrendingUp,
	ArrowDown,
	RefreshCcw,
	Star,
	Clock,
	DollarSign,
	Target,
	CheckCircle,
	HelpCircle
} from 'lucide-react';
import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip as RechartsTooltip,
	ResponsiveContainer,
	Legend
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { Button } from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';

interface StatCardProps {
	icon: React.ElementType;
	label: string;
	value: string | number;
	trend?: string;
	trendValue?: number;
	description?: string;
	loading?: boolean;
	className?: string;
	color?: string;
}

function StatCard({
	icon: Icon,
	label,
	value,
	trend,
	trendValue,
	description,
	loading,
	className,
	color = 'var(--admin-primary)'
}: StatCardProps) {
	const isPositive = trendValue !== undefined && trendValue >= 0;

	return (
		<Card className={`relative transform transition-all duration-300 hover:scale-102 rounded-4 shadow-sm hover-lift ${className || ''}`}>
			{description && (
				<div className="absolute top-2 right-2 z-10">
					<div className="relative group">
						<HelpCircle className="w-3 h-3 md:w-4 md:h-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-help" />
						<div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-20">
							{description}
							<div className="absolute top-full right-2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
						</div>
					</div>
				</div>
			)}
			<CardContent className="p-4">
				<div className="flex items-center justify-between">
					<div className="flex items-center">
						<div 
							className="p-3 rounded-lg shadow-sm flex items-center justify-center"
							style={{ 
								background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
								width: '48px',
								height: '48px'
							}}
						>
							<Icon className="w-6 h-6 text-white" />
						</div>
						<div className="ml-4">
							<p className="text-xs font-medium uppercase text-gray-500 mb-1">{label}</p>
							{loading ? (
								<LoadingSpinner size="sm" />
							) : (
								<h3 className="text-2xl font-bold text-gray-800 dark:text-white">
									{typeof value === 'number' ? value.toLocaleString() : value}
								</h3>
							)}
						</div>
					</div>
					{trend && (
						<div className={`flex items-center px-2 py-1 rounded-md text-sm ${isPositive ? 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20' : 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20'}`}>
							{isPositive ? (
								<TrendingUp className="w-4 h-4 mr-1" />
							) : (
								<ArrowDown className="w-4 h-4 mr-1" />
							)}
							<span className="text-sm font-medium">{trend}</span>
						</div>
					)}
				</div>
			</CardContent>
		</Card>
	);
}

const visitorData = [
	{ name: 'Jan', visitors: 4200, bookings: 2800, revenue: 125000 },
	{ name: 'Feb', visitors: 3800, bookings: 2200, revenue: 98000 },
	{ name: 'Mar', visitors: 5200, bookings: 3400, revenue: 156000 },
	{ name: 'Apr', visitors: 4800, bookings: 3100, revenue: 142000 },
	{ name: 'May', visitors: 6100, bookings: 4200, revenue: 189000 },
	{ name: 'Jun', visitors: 5500, bookings: 3800, revenue: 168000 }
];

function ActivityFeed({ activities = [], isLoading = false }: { activities?: any[], isLoading?: boolean }) {
	if (isLoading) {
		return (
			<Card className="h-full rounded-4 shadow-sm">
				<CardHeader className="border-b border-gray-100 dark:border-gray-800 p-4">
					<div className="flex items-center space-x-2">
						<Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
						<CardTitle className="mb-0">Recent Activities</CardTitle>
					</div>
				</CardHeader>
				<CardContent className="flex items-center justify-center p-4 h-60">
					<LoadingSpinner size="lg" />
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="h-full flex flex-col rounded-4 shadow-sm">
			<CardHeader className="border-b border-gray-100 dark:border-gray-800 p-4">
				<div className="flex items-center space-x-2">
					<Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
					<CardTitle className="mb-0">Recent Activities</CardTitle>
				</div>
			</CardHeader>
			<CardContent className="p-0 flex-1 overflow-hidden">
				{activities.length === 0 ? (
					<div className="p-4 text-center text-gray-500 text-sm">
						No recent activities found
					</div>
				) : (
					<div className="divide-y divide-gray-100 dark:divide-gray-800 overflow-y-auto max-h-[400px]">
						{activities.map((activity: any) => (
							<div
								key={activity.id}
								className="p-4 hover:bg-[var(--admin-tertiary)] transition-colors duration-200 cursor-pointer"
							>
								<div className="flex-1 min-w-0">
									<p className="text-sm font-medium text-gray-800 dark:text-gray-200 flex items-center flex-wrap">
										<span className="text-indigo-600 dark:text-indigo-400 truncate">{activity.user}</span>{' '}
										<span className="mx-1">{activity.action}</span>
									</p>
									<p className="text-xs text-gray-500 mt-1 flex items-center">
										<Clock className="w-3 h-3 text-gray-400 mr-1 flex-shrink-0" />
										{activity.time}
									</p>
								</div>
							</div>
						))}
					</div>
				)}
			</CardContent>
		</Card>
	);
}

function PerformanceMetrics({ metrics = null, isLoading = false }: { 
	metrics?: { 
		engagement: number, 
		successRate: number, 
		growth: number 
	} | null, 
	isLoading?: boolean
}) {
	const displayMetrics = metrics || {
		engagement: 85,
		successRate: 73,
		growth: 92
	};

	if (isLoading) {
		return (
			<Card className="h-full rounded-4 shadow-sm">
				<CardHeader className="border-b border-gray-100 dark:border-gray-800 p-4">
					<div className="flex items-center space-x-2">
						<Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
						<CardTitle className="mb-0">Performance Metrics</CardTitle>
					</div>
				</CardHeader>
				<CardContent className="flex items-center justify-center p-4 h-60">
					<LoadingSpinner size="lg" />
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="h-full rounded-4 shadow-sm">
			<CardHeader className="border-b border-gray-100 dark:border-gray-800 p-4">
				<div className="flex items-center space-x-2">
					<Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
					<CardTitle className="mb-0">Performance Metrics</CardTitle>
				</div>
			</CardHeader>
			<CardContent className="p-4">
				<div className="space-y-6">
					<div>
						<div className="flex justify-between items-center mb-2">
							<div className="flex items-center space-x-2">
								<CheckCircle className="w-5 h-5 text-green-500" />
								<span className="text-sm font-medium text-gray-600 dark:text-gray-300">Booking Success Rate</span>
								<div className="relative group">
									<HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
									<div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-20">
										Percentage of successful bookings
										<div className="absolute top-full left-2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
									</div>
								</div>
							</div>
							<span className="text-sm font-medium text-green-600 dark:text-green-400">{displayMetrics.engagement}%</span>
						</div>
						<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
							<div
								className="bg-green-500 dark:bg-green-400 rounded-full h-2.5 transition-all duration-500"
								style={{ width: `${displayMetrics.engagement}%` }}
							/>
						</div>
					</div>

					<div>
						<div className="flex justify-between items-center mb-2">
							<div className="flex items-center space-x-2">
								<UsersIcon className="w-5 h-5 text-blue-500" />
								<span className="text-sm font-medium text-gray-600 dark:text-gray-300">User Satisfaction</span>
								<div className="relative group">
									<HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
									<div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-20">
										Average user satisfaction rating
										<div className="absolute top-full left-2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
									</div>
								</div>
							</div>
							<span className="text-sm font-medium text-blue-600 dark:text-blue-400">{displayMetrics.successRate}%</span>
						</div>
						<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
							<div
								className="bg-blue-500 dark:bg-blue-400 rounded-full h-2.5 transition-all duration-500"
								style={{ width: `${displayMetrics.successRate}%` }}
							/>
						</div>
					</div>

					<div>
						<div className="flex justify-between items-center mb-2">
							<div className="flex items-center space-x-2">
								<TrendingUp className="w-5 h-5 text-purple-500" />
								<span className="text-sm font-medium text-gray-600 dark:text-gray-300">Revenue Growth</span>
								<div className="relative group">
									<HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
									<div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-20">
										Month-over-month revenue growth
										<div className="absolute top-full left-2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
									</div>
								</div>
							</div>
							<span className="text-sm font-medium text-purple-600 dark:text-purple-400">{displayMetrics.growth}%</span>
						</div>
						<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
							<div
								className="bg-purple-500 dark:bg-purple-400 rounded-full h-2.5 transition-all duration-500"
								style={{ width: `${displayMetrics.growth}%` }}
							/>
						</div>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}

const PlatformStatistics = React.memo(({ timeSeriesData, isLoading }: { 
	timeSeriesData: any[],
	isLoading: boolean
}) => {
	const [error, setError] = useState<string | null>(null);
	
	useEffect(() => {
		setError(null);
		
		if (!timeSeriesData?.length && !isLoading) {
			setError('No data available for the selected time range');
		}
	}, [timeSeriesData, isLoading]);

	if (isLoading) {
		return (
			<Card className="h-full rounded-4 shadow-sm">
				<CardHeader className="border-b border-gray-100 dark:border-gray-800 p-4">
					<div className="flex items-center space-x-2">
						<TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
						<CardTitle className="mb-0">Platform Growth</CardTitle>
					</div>
				</CardHeader>
				<CardContent className="flex items-center justify-center p-4 h-60">
					<LoadingSpinner size="lg" />
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="h-full rounded-4 shadow-sm">
			<CardHeader className="border-b border-gray-100 dark:border-gray-800 p-4">
				<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-2">
					<div className="flex items-center space-x-2">
						<TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
						<CardTitle className="mb-0">Platform Growth</CardTitle>
					</div>
					{error && (
						<div className="text-xs text-amber-500 mr-2">{error}</div>
					)}
				</div>
			</CardHeader>
			<CardContent className="p-4">
				<div className="h-80">
					<ResponsiveContainer width="100%" height="100%">
						<AreaChart
							data={visitorData}
							margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
						>
							<defs>
								<linearGradient id="visitors" x1="0" y1="0" x2="0" y2="1">
									<stop offset="5%" stopColor="var(--admin-primary)" stopOpacity={0.4}/>
									<stop offset="95%" stopColor="var(--admin-primary)" stopOpacity={0}/>
								</linearGradient>
								<linearGradient id="bookings" x1="0" y1="0" x2="0" y2="1">
									<stop offset="5%" stopColor="var(--admin-success)" stopOpacity={0.4}/>
									<stop offset="95%" stopColor="var(--admin-success)" stopOpacity={0}/>
								</linearGradient>
								<linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
									<stop offset="5%" stopColor="var(--admin-accent)" stopOpacity={0.4}/>
									<stop offset="95%" stopColor="var(--admin-accent)" stopOpacity={0}/>
								</linearGradient>
							</defs>
							<CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
							<XAxis
								dataKey="name"
								className="text-gray-600 dark:text-gray-400"
								tick={{ fontSize: 9 }}
								tickMargin={5}
								height={30}
								minTickGap={5}
							/>
							<YAxis
								className="text-gray-600 dark:text-gray-400"
								tick={{ fontSize: 9 }}
								width={30}
								tickFormatter={(value) => value >= 1000 ? `${(value / 1000).toFixed(0)}k` : `${value}`}
							/>
							<RechartsTooltip
								contentStyle={{
									backgroundColor: 'rgba(255, 255, 255, 0.95)',
									border: 'none',
									borderRadius: '0.5rem',
									boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
									padding: '6px 8px',
									fontSize: '11px'
								}}
								formatter={(value: number, name: string) => {
									const formattedName = name === 'visitors' 
										? 'Visitors' 
										: name === 'bookings' 
											? 'Bookings' 
											: 'Revenue';
									return [value.toLocaleString(), formattedName];
								}}
							/>
							<Legend 
								iconType="circle"
								iconSize={8}
								wrapperStyle={{ paddingTop: 8, fontSize: '10px' }}
								formatter={(value: string) => {
									return value === 'visitors' 
										? 'Visitors' 
										: value === 'bookings' 
											? 'Bookings' 
											: 'Revenue';
								}}
							/>
							<Area
								type="monotone"
								dataKey="visitors"
								name="visitors"
								stroke="var(--admin-primary)"
								fill="url(#visitors)"
								strokeWidth={2}
							/>
							<Area
								type="monotone"
								dataKey="bookings"
								name="bookings"
								stroke="var(--admin-success)"
								fill="url(#bookings)"
								strokeWidth={2}
							/>
							<Area
								type="monotone"
								dataKey="revenue"
								name="revenue"
								stroke="var(--admin-accent)"
								fill="url(#revenue)"
								strokeWidth={2}
							/>
						</AreaChart>
					</ResponsiveContainer>
				</div>
			</CardContent>
		</Card>
	);
});

function PopularDestinations({ destinations = [], isLoading = false }: { destinations?: any[], isLoading?: boolean }) {
	const displayDestinations = destinations.length > 0 ? destinations : [];

	if (isLoading) {
		return (
			<Card className="h-full rounded-4 shadow-sm">
				<CardHeader className="border-b border-gray-100 dark:border-gray-800 p-4">
					<div className="flex items-center justify-between w-full">
						<div className="flex items-center space-x-2">
							<Star className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
							<CardTitle className="mb-0">Popular Destinations</CardTitle>
						</div>
					</div>
				</CardHeader>
				<CardContent className="flex items-center justify-center p-4 h-60">
					<LoadingSpinner size="lg" />
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="h-full rounded-4 shadow-sm">
			<CardHeader className="border-b border-gray-100 dark:border-gray-800 p-4">
				<div className="flex items-center justify-between w-full">
					<div className="flex items-center space-x-2">
						<Star className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
						<CardTitle className="mb-0">Popular Destinations</CardTitle>
					</div>
				</div>
			</CardHeader>
			<CardContent className="p-0">
				{displayDestinations.length === 0 ? (
					<div className="p-4 text-center text-gray-500 text-sm">
						No destinations found
					</div>
				) : (
					<div className="divide-y divide-gray-100 dark:divide-gray-800 max-h-[500px] overflow-y-auto">
						{displayDestinations.map((destination: any, index: number) => (
							<div
								key={index}
								className="p-4 hover:bg-[var(--admin-tertiary)] transition-colors duration-200 cursor-pointer"
							>
								<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
									<div className="w-full sm:w-auto">
										<h3 className="font-medium text-sm text-gray-800 dark:text-white flex items-center">
											<MapPin className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0" />
											<span className="truncate">{destination.name}</span>
										</h3>
										<div className="flex items-center mt-2 text-sm text-gray-500">
											<Heart className="w-4 h-4 mr-1" />
											{destination.bookings} bookings
										</div>
									</div>
									<div className="text-right w-full sm:w-auto mt-2 sm:mt-0">
										<span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium flex items-center justify-end sm:justify-start">
											<Star className="w-4 h-4 mr-1 text-indigo-500" />
											{destination.rating} rating
										</span>
										<div className="mt-2 w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
											<div
												className="bg-indigo-600 dark:bg-indigo-400 rounded-full h-2.5 transition-all duration-500"
												style={{ width: `${(destination.rating / 5) * 100}%` }}
											/>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				)}
			</CardContent>
		</Card>
	);
}

const MemoizedActivityFeed = React.memo(ActivityFeed);
const MemoizedPerformanceMetrics = React.memo(PerformanceMetrics);
const MemoizedPopularDestinations = React.memo(PopularDestinations);

function Dashboard() {
	const [isLoading, setIsLoading] = useState(true);
	const [stats, setStats] = useState({
		totalBookings: 0,
		totalUsers: 0,
		totalDestinations: 0,
		pendingEnquiries: 0,
		totalRevenue: 0,
		avgRating: 0
	});

	const [recentActivities] = useState([
		{ 
			id: 1, 
			type: 'booking', 
			user: 'John Doe', 
			action: 'booked Goa Beach Wedding Package', 
			time: '2 hours ago',
			amount: '$2,500'
		},
		{ 
			id: 2, 
			type: 'enquiry', 
			user: 'Jane Smith', 
			action: 'submitted wedding enquiry for Kerala', 
			time: '4 hours ago',
			amount: null
		},
		{ 
			id: 3, 
			type: 'user', 
			user: 'Mike Johnson', 
			action: 'registered new account', 
			time: '6 hours ago',
			amount: null
		},
		{ 
			id: 4, 
			type: 'blog', 
			user: 'Admin', 
			action: 'published "Top 10 Wedding Destinations"', 
			time: '1 day ago',
			amount: null
		},
		{ 
			id: 5, 
			type: 'booking', 
			user: 'Sarah Wilson', 
			action: 'booked Rajasthan Palace Wedding', 
			time: '1 day ago',
			amount: '$3,200'
		}
	]);

	const [popularDestinations] = useState([
		{ name: 'Goa Beach Wedding', bookings: 45, rating: 4.8, revenue: 112500, image: '/img/tour/1.jpg' },
		{ name: 'Kerala Backwater Wedding', bookings: 38, rating: 4.9, revenue: 95000, image: '/img/tour/2.jpg' },
		{ name: 'Rajasthan Palace Wedding', bookings: 32, rating: 4.7, revenue: 102400, image: '/img/tour/3.jpg' },
		{ name: 'Himachal Mountain Wedding', bookings: 28, rating: 4.6, revenue: 78400, image: '/img/tour/1.jpg' }
	]);

	const [performanceMetrics] = useState({
		engagement: 85,
		successRate: 73,
		growth: 92
	});

	useEffect(() => {
		const fetchDashboardData = async () => {
			setIsLoading(true);
			try {
				await new Promise(resolve => setTimeout(resolve, 1500));
				
				setStats({
					totalBookings: 156,
					totalUsers: 1247,
					totalDestinations: 24,
					pendingEnquiries: 18,
					totalRevenue: 788000,
					avgRating: 4.7
				});
			} catch (error) {
				console.error('Error fetching dashboard data:', error);
			} finally {
				setIsLoading(false);
			}
		};

		fetchDashboardData();
	}, []);

	const refreshData = async () => {
		setIsLoading(true);
		await new Promise(resolve => setTimeout(resolve, 1000));
		setIsLoading(false);
	};

	const formatCurrency = (amount: number) => {
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: 0,
			maximumFractionDigits: 0
		}).format(amount);
	};

	return (
		<div className="p-6 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen">
			<div className="mb-8 bg-white dark:bg-gray-800 rounded-4 shadow-sm p-6">
				<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
					<div>
						<nav aria-label="breadcrumb" className="mb-2">
							<ol className="flex items-center space-x-2 text-sm text-gray-500">
								<li>Home</li>
								<li>/</li>
								<li className="text-gray-800 dark:text-white">Dashboard</li>
							</ol>
						</nav>
						<h1 className="text-3xl font-bold text-gray-800 dark:text-white">
							Dashboard Overview
						</h1>
						<p className="text-base text-gray-500 mt-2">
							Track your wedding destination bookings, revenue, and platform performance
						</p>
					</div>
					<div className="flex items-center gap-3">
						<Button
							variant="secondary"
							icon={RefreshCcw}
							loading={isLoading}
							onClick={refreshData}
							className="text-sm py-2 px-3"
						>
							Refresh Data
						</Button>
					</div>
				</div>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
				<StatCard
					icon={Heart}
					label="TOTAL BOOKINGS"
					value={stats.totalBookings}
					trend="+12%"
					trendValue={12}
					description="Total wedding bookings"
					loading={isLoading}
					className="shadow-sm hover:shadow-md"
					color="#ef4444"
				/>
				<StatCard
					icon={UsersIcon}
					label="Total Users"
					value={stats.totalUsers}
					trend="+8%"
					trendValue={8}
					description="Registered users"
					loading={isLoading}
					className="shadow-sm hover:shadow-md"
					color="#10b981"
				/>
				<StatCard
					icon={MapPin}
					label="Destinations"
					value={stats.totalDestinations}
					trend="+3%"
					trendValue={3}
					description="Available wedding destinations"
					loading={isLoading}
					className="shadow-sm hover:shadow-md"
					color="#f59e0b"
				/>
				<StatCard
					icon={DollarSign}
					label="Total Revenue"
					value={formatCurrency(stats.totalRevenue)}
					trend="+15%"
					trendValue={15}
					description="Total revenue generated"
					loading={isLoading}
					className="shadow-sm hover:shadow-md"
					color="#8b5cf6"
				/>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4 lg:gap-6 mb-4 sm:mb-6 md:mb-8">
				<div className="lg:col-span-2">
					<PlatformStatistics 
						timeSeriesData={visitorData}
						isLoading={isLoading} 
					/>
				</div>
				<div className="lg:col-span-1">
					<MemoizedPerformanceMetrics 
						metrics={{
							engagement: performanceMetrics.engagement,
							successRate: performanceMetrics.successRate,
							growth: performanceMetrics.growth
						}} 
						isLoading={isLoading} 
					/>
				</div>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
				<div className="lg:col-span-2">
					<MemoizedPopularDestinations 
						destinations={popularDestinations} 
						isLoading={isLoading} 
					/>
				</div>
				<div className="lg:col-span-1">
					<MemoizedActivityFeed 
						activities={recentActivities} 
						isLoading={isLoading} 
					/>
				</div>
			</div>
		</div>
	);
}

export default React.memo(Dashboard);