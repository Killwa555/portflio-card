import { useEffect, useRef } from 'react';

const MatrixRain = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // دالة لضبط أبعاد الكانفاس لتطابق شاشة المستخدم بدقة
        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        // استدعاء الدالة فوراً عند التحميل
        setCanvasSize();

        // الحروف
        const katakana = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const alphabet = katakana;

        const fontSize = 16;
        // حساب عدد الأعمدة بناءً على العرض الحالي
        let columns = canvas.width / fontSize;

        const drops = [];
        // ملء المصفوفة بالأعمدة
        const initDrops = () => {
            columns = canvas.width / fontSize;
            for (let x = 0; x < columns; x++) {
                // إذا كان العمود جديد، ابدأ من 1، وإلا احتفظ بموقعه
                if (!drops[x]) drops[x] = 1;
            }
        };
        initDrops();

        const draw = () => {
            // رسم طبقة شفافة للإخفاء التدريجي (الذيل)
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#07FF24'; // اللون الأخضر
            ctx.font = fontSize + 'px monospace'; // استخدام خط ثابت العرض

            for (let i = 0; i < drops.length; i++) {
                const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        const interval = setInterval(draw, 33);

        // مراقبة تغيير حجم الشاشة (مهم جداً لمنع التمطط)
        const handleResize = () => {
            setCanvasSize();
            initDrops(); // إعادة حساب الأعمدة لتملأ الشاشة الجديدة
        };

        window.addEventListener('resize', handleResize);

        return () => {
            clearInterval(interval);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            // fixed: عشان يغطي الصفحة كاملة كما هو الحال في المتخفي عندك
            // inset-0: من كل الجهات
            className="fixed inset-0 w-full h-full z-0 opacity-20 pointer-events-none"
        />
    );
};

export default MatrixRain;