import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
// import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

@Component({
  selector: 'app-infinite-scroll',
  imports: [],
  templateUrl: './infinite-scroll.component.html',
  styleUrl: './infinite-scroll.component.scss',
})
export class InfiniteScrollComponent {
  onScroll() {
    console.log('scrolled!!');
  }

  records = [
    {
      userId: 1,
      id: 1,
      title: 'delectus aut autem',
      completed: false,
    },
    {
      userId: 1,
      id: 2,
      title: 'quis ut nam facilis et officia qui',
      completed: false,
    },
    {
      userId: 1,
      id: 3,
      title: 'fugiat veniam minus',
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: 'et porro tempora',
      completed: true,
    },
  ];
}
