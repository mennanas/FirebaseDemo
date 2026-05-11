import { Component, afterNextRender, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initializeApp, getApps } from 'firebase/app';
import { getDatabase, ref, onValue } from 'firebase/database';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('firebase-demo');
  protected readonly courses = signal<string[]>([]);

  constructor() {
    afterNextRender(() => {
      const app = getApps().length ? getApps()[0] : initializeApp(environment.firebase);
      const db = getDatabase(app);

      onValue(
        ref(db, '/courses'),
        (snapshot) => {
          const value = snapshot.val();
          const list = value ? (Object.values(value) as string[]).filter(Boolean) : [];
          this.courses.set(list);
          console.log('courses:', list);
        },
        (error) => console.error('firebase read error:', error),
      );
    });
  }
}
