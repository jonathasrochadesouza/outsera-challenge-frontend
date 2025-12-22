import { Component } from '@angular/core';

import { MultipleWinnersComponent } from '../../components/multiple-winners-component/multiple-winners-component';
import { StudiosWinCountComponent } from '../../components/studios-win-count-component/studios-win-count-component';
import { IntervalForProducersComponent } from '../../components/interval-for-producers-component/interval-for-producers-component';
import { WinnersByYearComponent } from '../../components/winners-by-year-component/winners-by-year-component';

@Component({
  selector: 'app-dashboard',
  imports: [MultipleWinnersComponent, StudiosWinCountComponent, IntervalForProducersComponent, WinnersByYearComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
