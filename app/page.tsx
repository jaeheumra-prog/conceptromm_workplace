'use client';

import { useRef, useEffect } from 'react';

export default function GameCanvas() {
  // 1. Canvas 요소에 접근하기 위한 변수(Ref) 생성
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 2. 캔버스 크기 설정 (원하는 해상도)
    canvas.width = 800;
    canvas.height = 600;

    let animationFrameId: number;
    let xPos = 0; // 사각형의 X 좌표 변수

    // 3. 게임 루프 (Render Loop) 함수
    const render = () => {
      // [A] 이전 프레임 지우기 (이걸 안 하면 잔상이 남습니다)
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // [B] 배경 그리기
      ctx.fillStyle = '#111827'; // 다크 모드 배경색
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // [C] 로직 처리: x 좌표를 조금씩 이동
      xPos += 2;
      if (xPos > canvas.width) xPos = -50; // 화면 밖으로 나가면 왼쪽에서 다시 등장

      // [D] 물체 그리기 (움직이는 민트색 사각형)
      ctx.fillStyle = '#10b981';
      ctx.fillRect(xPos, 275, 50, 50);

      // [E] 다음 프레임 호출 (약 1/60초 후 다시 실행)
      animationFrameId = window.requestAnimationFrame(render);
    };

    // 루프 시작
    render();

    // 4. 컴포넌트가 사라질 때 애니메이션 종료 (메모리 누수 방지)
    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black">
      <h1 className="text-white mb-6 text-3xl font-bold font-mono">Web Game Space v1.0</h1>
      
      {/* 실제 게임이 그려지는 도화지 */}
      <canvas
        ref={canvasRef}
        className="border-4 border-emerald-500 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.4)]"
      />
      
      <div className="mt-8 text-emerald-400 font-mono text-sm">
        <p>상태: 렌더링 중 (60FPS)</p>
        <p>엔진: Canvas API + React Hooks</p>
      </div>
    </div>
  );
}