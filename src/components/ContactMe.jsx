import { useState } from 'react';
import github from '../assets/icons/github.svg';
import xx from '../assets/icons/x.svg';
import linkedIn from '../assets/icons/linkedin.svg';

export default function ContactForm() {
    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        formData.append("access_key", "fb8c16c2-5335-4d0d-b8c3-861a68efb582");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();
        setResult(data.success ? "Success!" : "Error");
    };

    return (
        <section id="contact" className="min-h-[80vh] flex items-center justify-center py-20 md:w-full mx-7">
            <form
                onSubmit={onSubmit}
                className="w-full max-w-lg p-10 bg-[#0a0a0a]/80 backdrop-blur-xl border border-[#07FF24]/20 rounded-2xl shadow-[0_0_50px_rgba(7,255,36,0.05)] transition-all duration-500 hover:border-[#07FF24]/50"
            >
                {/* العنوان الفرعي للفورم بطابع تقني */}
                <h2 className="text-[#07FF24] font-mono text-xl mb-8 border-l-4 border-[#07FF24] pl-4 tracking-tighter">
                    Get IN Touch
                </h2>

                <div className='mb-6  w-fit rounded-2xl  transition-all duration-300 flex space-x-7'>
                    <div className='border-2 w-fit transition-all duration-300 bg-white/30 rounded-2xl hover:scale-120 hover:drop-shadow-[2px_2px_15px_gray]'>
                        <a href="https://x.com/cs_beast1"><img src={xx} alt="x.com" /></a>
                    </div>

                    <div className='border-2 bg-white/50 w-fit rounded-2xl transition-all duration-300 hover:scale-120 hover:drop-shadow-[2px_2px_15px_gray]'>
                        <a href="https://github.com/Killwa555"><img src={github} width={50} alt="github.com" /></a>
                    </div>

                    <div className='border-2 w-fit rounded-2xl hover:scale-120 transition-all duration-300 bg-white hover:drop-shadow-[2px_2px_15px_blue]'>
                        <a href="https://www.linkedin.com/in/%D8%B9%D8%A8%D8%AF-%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2-%D8%A7%D9%84%D9%8A%D8%A7%D9%85%D9%8A-1365b33a7/"><img src={linkedIn} width={50} alt="x.com" /></a>
                    </div>
                </div>
                <h1 className='text-4xl mb-3 text-cyan-400 drop-shadow-[2px_2px_24px_cyan] animate-bounce'>OR</h1>

                {/* حقل الاسم */}
                <div className="relative mb-6">
                    <label className="text-[#07FF24]/60 drop-shadow-[2px_2px_20px_yellow] animate-pulse font-mono text-xs uppercase mb-1 block ml-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        required
                        placeholder="Ex: AbdulAziz"
                        className="w-full bg-black/40 border border-white/5 rounded-xl p-4 text-white outline-none focus:border-[#07FF24] focus:ring-1 focus:ring-[#07FF24]/30 transition-all font-mono placeholder:text-gray-700"
                    />
                </div>

                {/* حقل الإيميل */}
                <div className="relative mb-6">
                    <label className="text-[#07FF24]/60 drop-shadow-[2px_2px_20px_yellow] animate-pulse font-mono text-xs uppercase mb-1 block ml-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        required
                        placeholder="example@gmail.com"
                        className="w-full bg-black/40 border border-white/5 rounded-xl p-4 text-white outline-none focus:border-[#07FF24] focus:ring-1 focus:ring-[#07FF24]/30 transition-all font-mono placeholder:text-gray-700"
                    />
                </div>

                {/* حقل الرسالة */}
                <div className="relative mb-8">
                    <label className="text-[#07FF24]/60 drop-shadow-[2px_2px_20px_yellow] animate-pulse font-mono text-xs uppercase mb-1 block ml-1">Message</label>
                    <textarea
                        name="message"
                        required
                        rows="4"
                        placeholder="Enter your message sequence..."
                        className="w-full bg-black/40 border border-white/5 rounded-xl p-4 text-white outline-none focus:border-[#07FF24] focus:ring-1 focus:ring-[#07FF24]/30 transition-all font-mono resize-none placeholder:text-gray-700"
                    ></textarea>
                </div>

                {/* زر الإرسال */}
                <button
                    type="submit"
                    className="group relative w-full overflow-hidden py-4 bg-[#07FF24] text-black font-black uppercase tracking-widest rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_#07FF24] active:scale-95"
                >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        Send <span className="text-lg">⚡</span>
                    </span>
                    {/* تأثير اللمعان عند الهوفر */}
                    <div className="absolute inset-0 bg-white/20 `-translate-x-full` `group-hover:translate-x-full` transition-transform duration-500"></div>
                </button>

                {/* رسالة النتيجة */}
                {result && (
                    <div className="mt-6 p-3 rounded-lg bg-[#07FF24]/5 border border-[#07FF24]/20 text-center">
                        <p className="text-[#07FF24] font-mono text-sm tracking-widest animate-pulse">
                            {`> ${result}`}
                        </p>
                    </div>
                )}
            </form>
        </section>
    );
}