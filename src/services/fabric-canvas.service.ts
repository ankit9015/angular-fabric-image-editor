import { Injectable } from '@angular/core';
import * as fabric from 'fabric';

(fabric.FabricObject as any).customProperties = ['annotation'];

@Injectable({ providedIn: 'root' })
export class FabricCanvasService {
  private canvas!: fabric.Canvas;

  init(canvasEl: HTMLCanvasElement) {
    this.canvas = new fabric.Canvas(canvasEl, {
      selection: true,
      preserveObjectStacking: true,
    });

    this.registerEvents();
  }

  private registerEvents() {
    this.canvas.on('path:created', (e) => {
      e.path?.set({
        annotation: this.createEmptyAnnotation(),
      });
    });
  }

  getCanvas(): fabric.Canvas {
    return this.canvas;
  }
  async setBackgroundImage(url: string) {
    const img = await fabric.FabricImage.fromURL(url, {
      crossOrigin: 'anonymous',
    });

    img.selectable = false;
    img.evented = false;

    img.scaleToWidth(this.canvas.getWidth()!);

    this.canvas.backgroundImage = img;
    this.canvas.renderAll();
  }

  enableDrawing(color = '#ff0000', width = 4) {
    const brush = new fabric.PencilBrush(this.canvas);
    brush.color = color;
    brush.width = width;

    this.canvas.freeDrawingBrush = brush;
    this.canvas.isDrawingMode = true;
  }

  disableDrawing() {
    this.canvas.isDrawingMode = false;
  }

  addRect() {
    const rect = new fabric.Rect({
      left: 100,
      top: 100,
      width: 180,
      height: 120,
      fill: 'transparent',
      stroke: '#333',
      strokeWidth: 2,
    });

    rect.set({ annotation: this.createEmptyAnnotation() });
    this.canvas.add(rect);
  }

  addText() {
    const text = new fabric.Textbox('Text', {
      left: 120,
      top: 120,
      fontSize: 16,
    });

    text.set({ annotation: this.createEmptyAnnotation() });
    this.canvas.add(text);
  }

  saveJson() {
    return this.canvas.toJSON();
  }

  loadJson(json: any) {
    this.canvas.loadFromJSON(json, () => {
      this.canvas.renderAll();
    });
  }

  exportImage(): string {
    return this.canvas.toDataURL({
      format: 'png',
      multiplier: Math.max(1, window.devicePixelRatio),
      quality: 1,
      enableRetinaScaling: true
    });
  }
  
  

  private createEmptyAnnotation() {
    return {
      id: crypto.randomUUID(),
      comment: '',
      author: 'You',
      status: 'open',
      createdAt: Date.now(),
    };
  }
}
