This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# 3D ASCII Cube Animation

How to make a 3D ASCII Cube Animation using Tailwind CSS and React.

## Introduction

This project demonstrates how to render a 3D rotating cube using ASCII characters in a React component. It uses 3D rotation matrices and a Z-buffer algorithm to project 3D coordinates onto a 2D screen, all rendered within a preformatted text block.

## Setting up the project

To set up a new Next.js project, you can use the following command:
`npx create-next-app@latest`

This project uses Tailwind CSS for styling, which is included by default with the latest `create-next-app`.

Now you are ready to start.

## Implementation logic

Start creating a new component called `AsciiCube.tsx` inside the `components` folder. The code below shows the implementation of the cube generation logic, including the calculation of rotation matrices and surface rendering.

```tsx
"use client";
import React, { useEffect, useRef, useState } from "react";

/**
 * A true 3D ASCII cube generator.
 * Renders into a 2D string buffer using rotation matrices.
 */
const AsciiCube: React.FC = () => {
  const [frame, setFrame] = useState("");
  const A = useRef(0); // Rotation X
  const B = useRef(0); // Rotation Y
  const C = useRef(0); // Rotation Z

  const width = 60;
  const height = 60;
  const cubeSize = 20;
  const backgroundASCIICode = " ";

  const zBuffer = useRef<number[]>(new Array(width * height).fill(0));
  const buffer = useRef<string[]>(
    new Array(width * height).fill(backgroundASCIICode),
  );

  // Rotation Matrix Calculations
  const calculateX = (i: number, j: number, k: number, A: number, B: number, C: number) => {
    return (
      j * Math.sin(A) * Math.sin(B) * Math.cos(C) -
      k * Math.cos(A) * Math.sin(B) * Math.cos(C) +
      j * Math.cos(A) * Math.sin(C) +
      k * Math.sin(A) * Math.sin(C) +
      i * Math.cos(B) * Math.cos(C)
    );
  };

  const calculateY = (i: number, j: number, k: number, A: number, B: number, C: number) => {
    return (
      j * Math.cos(A) * Math.cos(C) +
      k * Math.sin(A) * Math.cos(C) -
      j * Math.sin(A) * Math.sin(B) * Math.sin(C) +
      k * Math.cos(A) * Math.sin(B) * Math.sin(C) -
      i * Math.cos(B) * Math.sin(C)
    );
  };

  const calculateZ = (i: number, j: number, k: number, A: number, B: number) => {
    return (
      k * Math.cos(A) * Math.cos(B) -
      j * Math.sin(A) * Math.cos(B) +
      i * Math.sin(B)
    );
  };

  const calculateForSurface = (cubeX: number, cubeY: number, cubeZ: number, ch: string) => {
    const x = calculateX(cubeX, cubeY, cubeZ, A.current, B.current, C.current);
    const y = calculateY(cubeX, cubeY, cubeZ, A.current, B.current, C.current);
    const z = calculateZ(cubeX, cubeY, cubeZ, A.current, B.current) + 100;

    const ooz = 1 / z;
    const xp = Math.floor(width / 2 + 40 * ooz * x * 2);
    const yp = Math.floor(height / 2 + 40 * ooz * y);

    const idx = xp + yp * width;
    if (idx >= 0 && idx < width * height) {
      if (ooz > zBuffer.current[idx]) {
        zBuffer.current[idx] = ooz;
        buffer.current[idx] = ch;
      }
    }
  };

  useEffect(() => {
    const renderInterval = setInterval(() => {
      buffer.current.fill(backgroundASCIICode);
      zBuffer.current.fill(0);

      // Render surfaces
      for (let cubeX = -cubeSize; cubeX < cubeSize; cubeX += 0.8) {
        for (let cubeY = -cubeSize; cubeY < cubeSize; cubeY += 0.8) {
          calculateForSurface(cubeX, cubeY, cubeSize, "#");
          calculateForSurface(cubeSize, cubeY, cubeX, "$");
          calculateForSurface(-cubeSize, cubeY, -cubeX, "@");
          calculateForSurface(-cubeX, cubeY, -cubeSize, "%");
          calculateForSurface(cubeX, cubeSize, cubeY, "*");
          calculateForSurface(cubeX, -cubeSize, -cubeY, "+");
        }
      }

      let output = "";
      for (let k = 0; k < width * height; k++) {
        output += k % width === 0 ? "\n" : buffer.current[k];
      }
      setFrame(output);

      // Update rotation angles
      A.current += 0.02;
      B.current += 0.05;
      C.current += 0.01;
    }, 30);

    return () => clearInterval(renderInterval);
  }, []);

  return (
    <pre className="text-[8px] sm:text-[10px] md:text-[12px] leading-[0.8] font-mono text-white opacity-80 select-none whitespace-pre">
      {frame}
    </pre>
  );
};

export default AsciiCube;
```

After that, you can use this component inside the `app/page.tsx` file to render the animation.

```tsx
import AsciiCube from "@/components/AsciiCube";

export default function Home() {
  return (
    <div className="flex flex-col h-screen w-screen bg-[#000000] text-[#d4d4d4] select-none font-mono">
      <main className="flex w-full h-full items-center justify-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <AsciiCube />
      </main>
    </div>
  );
}
```

## Wrapping up

This creates a responsive, rotating 3D cube rendered entirely with ASCII characters, styled using Tailwind CSS classes for positioning and font adjustments.

# cube-app
