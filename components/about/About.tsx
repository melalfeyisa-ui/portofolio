import AboutGlobeAnimate from "./AboutGlobeAnimate"
import AnimateBody from "./AnimateBody"
import AnimateHeading from "./AnimateHeading"
import AnimateParagraph from "./AnimateParagraph"
import AnimateTitle from "./AnimateTitle"
import GithubGraph from "./GithubGraph"

export default function About() {
  return (
    <section
      id="about"
      className="relative mb-10 flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      <div className="mx-auto flex w-[90%] flex-col items-start justify-center lg:max-w-[1212.8px]">
        <div className="mb-10 flex w-full items-center justify-between gap-x-2 md:mb-16">
          <AnimateTitle
            title={"About me"}
            className="text-left text-[40px] font-bold leading-[0.9em] tracking-tighter sm:text-[45px] md:text-[60px] lg:text-[80px]"
            wordSpace="mr-[14px]"
            charSpace="mr-[0.0001em]"
          />
          <AboutGlobeAnimate />
        </div>

        <div className="mx-auto flex w-full flex-col lg:max-w-[1200px] lg:flex-row lg:gap-20">
          <div className="lg:mg-16 mb-10 flex w-full flex-col gap-4 text-[18px] font-medium leading-relaxed tracking-wide md:mb-16 md:gap-6 md:text-[20px] md:leading-relaxed lg:max-w-[90%] lg:text-base">
            <AnimateParagraph
              paragraph="I am a professional Full-Stack Web Developer focused on building scalable, production-ready web applications."
              delay={1.5}
            />
            <AnimateParagraph
              paragraph="My technical expertise covers modern frontend frameworks (React, Next.js, Tailwind CSS) and backend systems (Node.js, Express, Django, Go), with hands-on experience in MongoDB and SQL databases. I design and implement robust REST and GraphQL APIs, CI/CD pipelines, and performance optimizations to ensure reliability at scale. I follow clean architecture principles, automated testing and comprehensive documentation to deliver maintainable, high quality code."
              delay={1.8}
            />
            <AnimateParagraph
              paragraph="I integrate Artificial Intelligence into products, applying NLP, computer vision, and predictive models to create intelligent, data-driven features. In blockchain and Web3, I build smart contracts and decentralized applications prioritizing security, auditability, and user-centric token flows. By combining AI with blockchain, I develop innovative solutions that enhance transparency, automation, and real-world utility."
              delay={2}
            />
            <AnimateParagraph
              paragraph="I focus on delivering pragmatic, future-ready solutions that bridge full stack engineering, AI, and blockchain to drive measurable business impact."
              delay={2.5}
            />
          </div>

          <div className="mb-24 flex w-full flex-col gap-4 leading-relaxed tracking-wide sm:mb-32 md:mb-40 md:gap-6 md:leading-relaxed lg:mb-16 lg:max-w-[90%]">
            <div className="flex flex-col gap-4 md:gap-3">
              <AnimateHeading title="Tech Stack" delay={0.5} />

              <AnimateBody
                text="React, Next.js, Tailwind CSS, Node.js, Express, Django, Go, MongoDB, SQL, REST, GraphQL, Git, Docker"
                delay={1}
                className="text-sm"
              />
            </div>
            <div className="flex flex-col gap-4 md:gap-3">
              <AnimateHeading title="AI Tools" delay={1.4} />
              <AnimateBody
                text="TensorFlow, PyTorch, scikit-learn, OpenAI API, Hugging Face, Pandas, NumPy"
                delay={1.5}
                className="text-sm"
              />
            </div>
            <div className="flex flex-col gap-4 md:gap-3">
              <AnimateHeading title="Blockchain & Web3 Tools" delay={1.6} />
              <AnimateBody
                text="Solidity, Ethereum, Hardhat, Web3.js, Ethers.js, IPFS, MetaMask"
                delay={2}
                className="text-sm"
              />
            </div>
          </div>
        </div>


        <div className="flex w-full flex-col justify-between gap-4 lg:max-w-[1200px] ">
          <GithubGraph />
        </div>
      </div>
    </section>
  )
}
