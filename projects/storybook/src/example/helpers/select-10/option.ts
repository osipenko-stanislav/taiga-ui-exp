import {Component, computed, inject} from '@angular/core';
import {changeDetection} from '../../compat';
import {encapsulation} from '../../compat';
import {TuiOptionWithValue} from '@taiga-ui/core';
import {tuiInjectValue} from '@taiga-ui/kit';

@Component({
    template: '<span>{{selected() ? "←" : ""}}</span>',
    styles: ':host { flex-direction: row-reverse; justify-content: start }',
    encapsulation,
    changeDetection,
    host: {'[style.font-weight]': 'selected() ? "bold" : null'},
})
export class Option<T> {
    private readonly option = inject<TuiOptionWithValue<T>>(TuiOptionWithValue);
    private readonly value = tuiInjectValue<T>();

    protected readonly selected = computed(() => this.value() === this.option.value());
}
