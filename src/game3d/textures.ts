import * as THREE from 'three';
import { RoleType } from '../types/game';

/** Creates a crisp CanvasTexture for the 3D Card Back (Green vs Coral + Lightning Bolt) */
export function createCardBackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 720;
  const ctx = canvas.getContext('2d')!;

  // Forest Green Left
  ctx.fillStyle = '#356B50';
  ctx.fillRect(0, 0, 512, 720);

  // Coral Right
  ctx.fillStyle = '#E87955';
  ctx.beginPath();
  ctx.moveTo(290, 0);
  ctx.lineTo(512, 0);
  ctx.lineTo(512, 720);
  ctx.lineTo(222, 720);
  ctx.closePath();
  ctx.fill();

  // Cream Lightning Bolt
  ctx.fillStyle = '#F7E9C8';
  ctx.strokeStyle = '#292820';
  ctx.lineWidth = 12;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(282, 0);
  ctx.lineTo(224, 216);
  ctx.lineTo(294, 240);
  ctx.lineTo(204, 470);
  ctx.lineTo(276, 490);
  ctx.lineTo(198, 720);
  ctx.lineTo(246, 720);
  ctx.lineTo(328, 466);
  ctx.lineTo(260, 442);
  ctx.lineTo(346, 212);
  ctx.lineTo(274, 192);
  ctx.lineTo(330, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center Gold "?" Medallion
  ctx.fillStyle = '#F4B942';
  ctx.strokeStyle = '#292820';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(256, 360, 88, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#292820';
  ctx.font = 'bold 116px Bangers, Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', 256, 368);

  // Outer Card Border
  ctx.strokeStyle = '#292820';
  ctx.lineWidth = 20;
  ctx.strokeRect(10, 10, 492, 700);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Creates a crisp CanvasTexture for the 3D Role Card Front */
export function createCardFrontTexture(
  roleName: string,
  roleType: RoleType,
  pointsCopy: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 720;
  const ctx = canvas.getContext('2d')!;

  const accent =
    roleType === 'police'
      ? '#356B50'
      : roleType === 'kallan'
        ? '#E87955'
        : '#F4B942';

  // Warm Cream Card Base
  ctx.fillStyle = '#F7E9C8';
  ctx.fillRect(0, 0, 512, 720);

  // Top Header Band
  ctx.fillStyle = accent;
  ctx.fillRect(24, 24, 464, 110);
  ctx.strokeStyle = '#292820';
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, 464, 110);

  ctx.fillStyle = roleType === 'police' ? '#F7E9C8' : '#292820';
  ctx.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SECRET ROLE', 256, 80);

  // Center Emblem Circle
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(256, 310, 115, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.stroke();

  ctx.fillStyle = roleType === 'police' ? '#F7E9C8' : '#292820';
  ctx.font = 'bold 96px Bangers, Impact, sans-serif';
  const iconChar = roleType === 'police' ? 'P' : roleType === 'kallan' ? 'K' : 'C';
  ctx.fillText(iconChar, 256, 320);

  // Role Title
  ctx.fillStyle = '#292820';
  ctx.font = 'bold 64px Bangers, Impact, sans-serif';
  ctx.fillText(roleName.toUpperCase(), 256, 505);

  // Bottom Points Pill
  ctx.fillStyle = '#F4B942';
  ctx.fillRect(42, 580, 428, 86);
  ctx.lineWidth = 8;
  ctx.strokeRect(42, 580, 428, 86);

  ctx.fillStyle = '#292820';
  ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(pointsCopy, 256, 624, 396);

  // Outer Border
  ctx.strokeStyle = '#292820';
  ctx.lineWidth = 20;
  ctx.strokeRect(10, 10, 492, 700);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Creates a crisp floating nameplate sprite texture for a 3D pawn */
export function createNameplateTexture(
  name: string,
  isSelected: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = isSelected ? '#F4B942' : '#F7E9C8';
  ctx.strokeStyle = '#292820';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(6, 6, 244, 60, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#292820';
  ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name.slice(0, 14), 128, 37);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Creates a crisp floating comic emote badge sprite texture ('!', '?', etc.) */
export function createEmoteTexture(
  symbol: string,
  bgColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = '#292820';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(64, 64, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = bgColor === '#E87955' ? '#F7E9C8' : '#292820';
  ctx.font = 'bold 64px Bangers, Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 64, 68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
