import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Movie } from '../models/movie.model';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class MoviesService {
  public movies$ = new BehaviorSubject<Movie[]>([]);
  private idCounter = 1;

  getMovies(searchName: string): Observable<Movie[]> {
    const trimmed = (searchName || '').trim().toLowerCase();
    return this.movies$.asObservable().pipe(
      map(movies =>
        !trimmed
          ? movies
          : movies.filter(m => m.name.toLowerCase().includes(trimmed))
      )
    );
  }

  addMovie(name: string) {
    const movie: Movie = {
      id: this.idCounter++,
      name: name.trim(),
      isOnline: false
    };
    this.movies$.next([...this.movies$.value, movie]);
  }

  updateMovie(movie: Movie) {
    this.movies$.next(
      this.movies$.value.map(m => (m.id === movie.id ? movie : m))
    );
  }

  deleteMovie(id: number) {
    this.movies$.next(this.movies$.value.filter(m => m.id !== id));
  }

  setAllOnline() {
    this.movies$.next(this.movies$.value.map(m => ({ ...m, isOnline: true })));
  }
}
