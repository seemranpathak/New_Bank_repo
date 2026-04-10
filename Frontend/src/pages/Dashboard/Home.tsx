import MagicBento from "../../components/ui/gsap/MagicBento";
import SplitText from "../../components/ui/gsap/SplitText";
import TextType from "../../components/ui/gsap/TextType";
import { useAuth } from "../../context/AuthContext";

export default function Home() {
  const { crntUser } = useAuth();

  if (!crntUser) return null; // <-- wait until user is loaded

  return (
    <section className="w-full min-h-[100vh] card-theme dark:bg-gray-800 text-theme dark:text-white rounded-3xl shadow border border-gray-200 dark:border-gray-700 p-8 opacity-0 animate-fadeIn">

            <div className=" w-full border-b pb-3 mb-6">
            <SplitText
            text={`Hello ${crntUser.name}!`}
            className="text-4xl font-semibold text-center text-indigo-600 dark:text-indigo-400"
            delay={100}
            duration={1}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            />
      </div>

        <div className="text-center">
            <TextType
            text={["Welcome to Law Junction", "Your all in one Law Junction"]}
            className="text-3xl font-semibold"
            textColors={['#4F46E5', '#4F46E5']}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="|"
            />
        </div>
        <div className="border border-gray-300 dark:border-gray-600 w-[35%] mx-auto mt-1"/>

        <div className="flex justify-center">
            <MagicBento 
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="9, 70, 229"
            />
        </div>
     </section>
  )
}
