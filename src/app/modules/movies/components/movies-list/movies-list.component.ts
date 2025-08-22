import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movie.model';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, startWith, switchMap, tap } from 'rxjs/operators';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-movies-list',
  templateUrl: './movies-list.component.html',
  styleUrls: ['./movies-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MoviesListComponent {
  movies$!: Observable<Movie[]>;
  searchControl = new FormControl('');
  newMovieControl = new FormControl('');

  constructor(private moviesService: MoviesService) {
    this.movies$ = this.searchControl.valueChanges.pipe(
      map(v => (v || '').trim()),
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(search => this.moviesService.getMovies(search)),
      tap((v) => console.log(v)),
      startWith([])
    );
  }

  addMovie() {
    const name = this.newMovieControl.value?.trim();
    if (name?.length > 0) {
      this.moviesService.addMovie(name);
      this.newMovieControl.setValue('');
    }
    this.searchControl.setValue(this.searchControl.value);
  }

  updateMovie(movie: Movie) {
    this.moviesService.updateMovie(movie);
  }

  deleteMovie(id: number) {
    this.moviesService.deleteMovie(id);
  }

  setAllOnline() {
    this.moviesService.setAllOnline();
    this.searchControl.setValue(this.searchControl.value);
  }
}
