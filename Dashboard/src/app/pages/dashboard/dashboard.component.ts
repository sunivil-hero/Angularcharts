import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { NgChartsModule } from 'ng2-charts';
import { ChartOptions, ChartData } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    NgChartsModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  // ======================
  // STATUS WIDGETS
  // ======================
  statusWidgets = [
    { title: 'Servers Online', value: 12, icon: 'cloud_done', color: 'green' },
    { title: 'Servers Offline', value: 3, icon: 'cloud_off', color: 'red' },
    { title: 'Active Alerts', value: 5, icon: 'notifications_active', color: 'orange' },
    { title: 'Network Usage', value: '72%', icon: 'network_check', color: 'blue' }
  ];

  // ======================
  // PIE CHART
  // ======================
  public pieChartData: ChartData<'pie'> = {
    labels: ['Used', 'Free'],
    datasets: [
      {
        data: [70, 30],
        backgroundColor: ['#007bff', '#e9ecef']
      }
    ]
  };

  public pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Disk Usage' }
    }
  };

  // ======================
  // LINE CHART
  // ======================
  public lineChartData: ChartData<'line'> = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        data: [20, 35, 30, 45, 50, 40, 60],
        label: 'Download Speed (Mbps)',
        borderColor: '#1E88E5',
        backgroundColor: 'rgba(30, 136, 229, 0.2)',
        fill: true
      },
      {
        data: [15, 25, 20, 35, 40, 30, 55],
        label: 'Upload Speed (Mbps)',
        borderColor: '#43A047',
        backgroundColor: 'rgba(67, 160, 71, 0.2)',
        fill: true
      }
    ]
  };

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' }
    }
  };

  // ======================
  // BAR CHART
  // ======================
  public barChartData: ChartData<'bar'> = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [12, 19, 7, 14, 20, 18, 10],
        label: 'Visitors',
        backgroundColor: '#4350ff'
      }
    ]
  };

  public barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Weekly Visitors' }
    }
  };
}
