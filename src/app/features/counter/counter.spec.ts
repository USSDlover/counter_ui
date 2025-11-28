import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Counter } from './counter';
import { CounterStore } from './counter.store';

describe('Counter', () => {
    let component: Counter;
    let fixture: ComponentFixture<Counter>;
    let store: any;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Counter],
            providers: [CounterStore]
        }).compileComponents();

        fixture = TestBed.createComponent(Counter);
        component = fixture.componentInstance;
        store = TestBed.inject(CounterStore);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have initial count of 0', () => {
        expect(store.count()).toBe(0);
    });

    it('should increment count', () => {
        store.increment();
        fixture.detectChanges();
        expect(store.count()).toBe(1);
    });

    it('should decrement count', () => {
        store.increment(); // 1
        store.increment(); // 2
        store.decrement(); // 1
        fixture.detectChanges();
        expect(store.count()).toBe(1);
    });

    it('should not decrement below 0', () => {
        store.decrement();
        fixture.detectChanges();
        expect(store.count()).toBe(0);
    });
});
