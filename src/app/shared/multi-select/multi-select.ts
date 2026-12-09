import { Component, EventEmitter, Input, Output } from '@angular/core';
import { LucideChevronDown } from '@lucide/angular';

export interface ISelectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-multi-select',
  templateUrl: './multi-select.html',
  imports: [LucideChevronDown],
  host: { class: 'block' },
})
export class MultiSelect {
  @Input() options: readonly ISelectOption[] = [];
  @Input() selected: string[] = [];
  @Input() placeholder = 'Select...';
  @Input() inputId = '';

  /** Emits the NEW array of selected values every time the user ticks or unticks an option */
  @Output() changed = new EventEmitter<string[]>();

  open = false; // the only state this component owns: is the list open?

  toggleOpen() {
    this.open = !this.open;
  }

  close() {
    this.open = false;
  }

  isSelected(value: string): boolean {
    return this.selected.includes(value);
  }

  labelOf(value: string): string {
    return this.options.find((o) => o.value === value)?.label ?? value;
  }

  onToggle(value: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    const others = this.selected.filter((v) => v !== value);
    this.changed.emit(checked ? [...others, value] : others);
  }
}
