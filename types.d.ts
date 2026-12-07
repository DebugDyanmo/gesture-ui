interface Landmark {
  x: number;
  y: number;
  z: number;
}

interface HandsResults {
  multiHandLandmarks?: Landmark[][];
}

interface HandsOptions {
  locateFile: (file: string) => string;
}

declare class Hands {
  constructor(options: HandsOptions);

  setOptions(options: {
    maxNumHands?: number;
    modelComplexity?: number;
    minDetectionConfidence?: number;
    minTrackingConfidence?: number;
  }): void;

  onResults(callback: (results: HandsResults) => void): void;

  send(options: { image: HTMLVideoElement }): Promise<void>;
}

declare const HAND_CONNECTIONS: Array<[number, number]>;

declare class Camera {
  constructor(
    video: HTMLVideoElement,
    options: {
      onFrame: () => Promise<void>;
      width: number;
      height: number;
    }
  );

  start(): Promise<void>;
}
