import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MovieComponent {
  @Input() movie!: Movie;
  @Output() update = new EventEmitter<Movie>();
  @Output() delete = new EventEmitter<number>();

  toggleOnline() {
    this.update.emit({ ...this.movie, isOnline: !this.movie.isOnline });
  }
}
