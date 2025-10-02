import { Component, inject, OnInit } from '@angular/core';
import { ButtonComponent } from '../../../../ui-components/components/button/button.component';
import { RouterModule } from '@angular/router';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { BROKER_NAV_LIST } from '../../../../shared/constants/app.constants';
import { INavTabs } from '../../../../shared/interfaces/navtabs.interface';
import { DetailsCardComponent } from '../details-card/details-card.component';
import { DatePipe } from '@angular/common';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

@Component({
  selector: 'app-main-page',
  imports: [ButtonComponent, NgbNavModule, RouterModule, DetailsCardComponent],
  providers: [DatePipe],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss',
})
export class MainPageComponent implements OnInit {
  private datePipe = inject(DatePipe);
  navList!: INavTabs[];
  filter!: string;

  iotData = [
    {
      id: 1,
      deviceName: 'Temp Sensor A1',
      type: 'Temperature',
      status: 'Active',
      value: '24.5 °C',
      location: 'Restroom 1',
    },
    {
      id: 2,
      deviceName: 'CO2 Sensor B3',
      type: 'Air Quality',
      status: 'Active',
      value: '410 ppm',
      location: 'Restroom 2',
    },
    {
      id: 3,
      deviceName: 'Motion Detector C2',
      type: 'Occupancy',
      status: 'Inactive',
      value: 'No Motion',
      location: 'Restroom 3',
    },
    {
      id: 4,
      deviceName: 'Vape Detector D1',
      type: 'Air Quality',
      status: 'Active',
      value: 'Not Detected',
      location: 'Restroom 1',
    },
    {
      id: 5,
      deviceName: 'Smart Switch E4',
      type: 'Power Control',
      status: 'Active',
      value: 'ON',
      location: 'Restroom 2',
    },
    {
      id: 6,
      deviceName: 'Fan Controller F5',
      type: 'HVAC',
      status: 'Active',
      value: 'Running',
      location: 'Restroom 1',
    },
    {
      id: 7,
      deviceName: 'Water Level G7',
      type: 'Fill Level',
      status: 'Active',
      value: '65%',
      location: 'Restroom 3',
    },
    {
      id: 8,
      deviceName: 'Fall Sensor H6',
      type: 'Safety',
      status: 'Active',
      value: 'No Fall',
      location: 'Restroom 2',
    },
  ];

  currentTime!: string | null;

  constructor() {
    Chart.register(...registerables);
  }

  ngOnInit(): void {
    this.navList = BROKER_NAV_LIST;
    this.currentTime = this.datePipe.transform(
      new Date(),
      'h:mm a - EEE, MMM d'
    );
    this.createBarChart();
    this.createRadarChart();
  }

  isActiveFilter(filterValue: string): boolean {
    return this.filter === filterValue;
  }
  createBarChart() {
    const ctx = document.getElementById('barChart') as HTMLCanvasElement;

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Sales 2024',
            data: [12, 19, 3, 5, 2, 3],
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1,
          },
          {
            label: 'Sales 2023',
            data: [8, 11, 6, 7, 5, 4],
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Sales (in thousands)',
            },
          },
          x: {
            title: {
              display: true,
              text: 'Month',
            },
          },
        },
        plugins: {
          legend: {
            display: true,
            position: 'top',
          },
        },
      },
    };

    new Chart(ctx, config);
  }

  createRadarChart() {
    const ctx = document.getElementById('radarChart') as HTMLCanvasElement;

    const config: ChartConfiguration<'radar'> = {
      type: 'radar',
      data: {
        labels: [
          'JavaScript',
          'TypeScript',
          'Angular',
          'React',
          'Node.js',
          'CSS',
        ],
        datasets: [
          {
            label: 'Developer A',
            data: [85, 90, 88, 70, 75, 80],
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 2,
            pointBackgroundColor: 'rgba(255, 99, 132, 1)',
          },
          {
            label: 'Developer B',
            data: [70, 75, 65, 90, 85, 88],
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 2,
            pointBackgroundColor: 'rgba(54, 162, 235, 1)',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: {
              stepSize: 20,
            },
          },
        },
        plugins: {
          legend: {
            display: true,
            position: 'top',
          },
        },
      },
    };

    new Chart(ctx, config);
  }
}
