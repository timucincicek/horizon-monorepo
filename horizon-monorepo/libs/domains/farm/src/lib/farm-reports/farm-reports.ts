import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  selector: 'farm-reports',
  templateUrl: './farm-reports.html',
})
export class ReportsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
