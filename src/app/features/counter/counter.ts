import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CounterStore } from './counter.store';

@Component({
    selector: 'app-counter',
    standalone: true,
    providers: [CounterStore],
    template: `
    <div class="flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-xl border border-gray-100 max-w-sm w-full mx-auto transition-all hover:shadow-2xl">
      <h2 class="text-2xl font-bold text-gray-800 mb-6 tracking-tight">Counter</h2>

      <div class="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-8 tabular-nums">
        {{ store.count() }}
      </div>

      <div class="flex gap-4 w-full">
        <button
          (click)="store.decrement()"
          [disabled]="store.count() === 0"
          class="flex-1 py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200
                 bg-gradient-to-br from-red-500 to-pink-600 shadow-lg shadow-red-500/30
                 hover:shadow-red-500/50 hover:scale-[1.02] active:scale-[0.98]
                 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:scale-100"
          aria-label="Decrement count">
          -
        </button>

        <button
          (click)="store.increment()"
          class="flex-1 py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200
                 bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30
                 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98]"
          aria-label="Increment count">
          +
        </button>
      </div>
    </div>
  `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Counter {
    readonly store = inject(CounterStore);
}
