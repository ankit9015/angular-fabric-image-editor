import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { FabricCanvasService } from '../../../services/fabric-canvas.service';
import * as fabric from 'fabric';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-editor',
  templateUrl: 'editor.html',
  styleUrls: ['./editor.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class EditorComponent implements AfterViewInit {
  @ViewChild('canvas', { static: true })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  selectedObject?: fabric.Object;
  annotationText = '';

  versions: any[] = [];

  constructor(public fabricService: FabricCanvasService) {}

  ngAfterViewInit() {
    this.fabricService.init(this.canvasRef.nativeElement);
    this.fabricService.setBackgroundImage('https://picsum.photos/1200/700');

    const canvas = this.fabricService.getCanvas();

    canvas.on('selection:created', (e) => this.onSelect(e));
    canvas.on('selection:updated', (e) => this.onSelect(e));
    canvas.on('selection:cleared', () => this.clearSelection());
  }

  onSelect(e: any) {
    this.selectedObject = e.selected?.[0];
    this.annotationText =
      (this.selectedObject as any)?.annotation?.comment || '';
  }

  clearSelection() {
    this.selectedObject = undefined;
    this.annotationText = '';
  }

  saveAnnotation() {
    if (!this.selectedObject) return;

    (this.selectedObject as any).annotation.comment = this.annotationText;
  }

  saveVersion() {
    this.versions.push(this.fabricService.saveJson());
  }

  loadVersion(version: any) {
    this.fabricService.loadJson(version);
  }
}
