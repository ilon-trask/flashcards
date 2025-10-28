import { Component, input, model } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabel } from 'primeng/floatlabel';
import { FormsModule } from '@angular/forms';

export type SetType = {
  id: string;
  title: string;
};

@Component({
  selector: 'set-dialog',
  imports: [Dialog, ButtonModule, InputTextModule, FloatLabel, FormsModule],
  templateUrl: './set-dialog.html',
  styleUrl: './set-dialog.css',
})
export class SetDialog {
  visible = model(false);
  data = model<SetType>({ id: window.crypto.randomUUID(), title: '' });
  isEditing = model(false);
  onSave = input<(data: SetType) => void>((data: SetType) => {
    console.log('default');
  });
  titleChange(e: Event) {
    this.data.update((d) => ({ ...d, title: (e.target as HTMLInputElement).value }));
  }

  save() {
    this.visible.set(false);
    this.onSave()(this.data());
  }
  cancel() {
    this.visible.set(false);
    this.data.set({ id: window.crypto.randomUUID(), title: '' });
  }
}
