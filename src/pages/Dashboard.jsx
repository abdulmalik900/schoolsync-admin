import React, { useEffect, useState } from 'react';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { Users, GraduationCap, CalendarCheck, DollarSign, RefreshCw, TrendingUp, TrendingDown, Clock, ChevronRight } from 'lucide-react';
import StatCard from '../components/StatCard';
import { fetchDashboardStats } from '../services/api';
import { revenueData, attendanceData } from '../services/mockData';
import './Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch stats", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 6 } },
    },
    scales: {
      y: { beginAtZero: true, border: { display: false }, grid: { color: 'rgba(0, 0, 0, 0.05)' } },
      x: { grid: { display: false }, border: { display: false } }
    },
    elements: {
      line: { tension: 0.4 },
      point: { radius: 0, hitRadius: 10, hoverRadius: 4 }
    }
  };

  return (
    <div className="page-container dashboard">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, Admin</h1>
          <p className="page-subtitle">Here is what's happening at your school today.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card-premium primary">
          <div className="stat-icon-premium"><Users size={24} /></div>
          <div className="stat-info-premium">
            <h3>Total Students</h3>
            <h2>{loading ? '...' : stats?.totalStudents.toLocaleString()}</h2>
            <p className="trend positive"><TrendingUp size={16} /> +4.5% from last month</p>
          </div>
        </div>
        
        <div className="stat-card-premium info">
          <div className="stat-icon-premium"><GraduationCap size={24} /></div>
          <div className="stat-info-premium">
            <h3>Active Teachers</h3>
            <h2>{loading ? '...' : stats?.totalTeachers}</h2>
            <p className="trend positive"><TrendingUp size={16} /> +2 new this week</p>
          </div>
        </div>

        <div className="stat-card-premium accent">
          <div className="stat-icon-premium"><CalendarCheck size={24} /></div>
          <div className="stat-info-premium">
            <h3>Attendance Rate</h3>
            <h2>{loading ? '...' : `${stats?.attendanceToday}%`}</h2>
            <p className="trend negative"><TrendingDown size={16} /> -1.2% today</p>
          </div>
        </div>

        <div className="stat-card-premium success">
          <div className="stat-icon-premium"><DollarSign size={24} /></div>
          <div className="stat-info-premium">
            <h3>Monthly Revenue</h3>
            <h2>{loading ? '...' : `$${stats?.revenueMonthly.toLocaleString()}`}</h2>
            <p className="trend positive"><TrendingUp size={16} /> +12.4% vs last month</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid-layout">
        <div className="charts-column">
          <div className="card chart-container">
            <div className="chart-header">
              <div>
                <h3 className="chart-title">Revenue & Fees Collection</h3>
                <p className="chart-subtitle">Yearly financial overview</p>
              </div>
              <select className="chart-filter"><option>2026</option><option>2025</option></select>
            </div>
            <div className="chart-wrapper">
              <Line data={revenueData} options={chartOptions} />
            </div>
          </div>
          <div className="card chart-container">
            <div className="chart-header">
              <div>
                <h3 className="chart-title">Weekly Attendance</h3>
                <p className="chart-subtitle">Student presence across the week</p>
              </div>
            </div>
            <div className="chart-wrapper">
              <Bar data={attendanceData} options={chartOptions} />
            </div>
          </div>
        </div>

        <div className="side-column">
          <div className="card recent-activity">
            <h3 className="card-title">Recent Activity</h3>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon bg-blue"><DollarSign size={16} /></div>
                <div className="activity-content">
                  <h4>Fee payment received</h4>
                  <p>John Doe paid $500 for Tuition</p>
                  <span className="activity-time"><Clock size={12}/> 10 mins ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon bg-green"><Users size={16} /></div>
                <div className="activity-content">
                  <h4>New student registered</h4>
                  <p>Emily Smith joined 10th Grade</p>
                  <span className="activity-time"><Clock size={12}/> 2 hours ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon bg-orange"><CalendarCheck size={16} /></div>
                <div className="activity-content">
                  <h4>Exam schedule updated</h4>
                  <p>Mid-terms shifted to next week</p>
                  <span className="activity-time"><Clock size={12}/> 5 hours ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon bg-red"><GraduationCap size={16} /></div>
                <div className="activity-content">
                  <h4>Teacher on leave</h4>
                  <p>Mr. Wilson marked absent</p>
                  <span className="activity-time"><Clock size={12}/> 1 day ago</span>
                </div>
              </div>
            </div>
            <button className="view-all-btn">View All Activity <ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
