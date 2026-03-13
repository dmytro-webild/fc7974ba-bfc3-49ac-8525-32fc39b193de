"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import SplitAbout from "@/components/sections/about/SplitAbout";
import FeatureCardTwentySeven from "@/components/sections/feature/FeatureCardTwentySeven";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { BookOpen, CheckCircle, Heart, Lightbulb, Sparkles, Star, Target } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="compact"
      sizing="medium"
      background="floatingGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Método NH"
          navItems={[
            { name: "Início", id: "hero" },
            { name: "Sobre", id: "about" },
            { name: "Vantagens", id: "features" },
            { name: "FAQ", id: "faq" }
          ]}
          button={{
            text: "Garanta Sua Vaga",            href: "https://pay.kiwify.com.br/uK4dyOj?afid=oy8U0nGi"
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Aprenda a Ganhar Dinheiro Online com o Método NH"
          description="O método completo para iniciantes ganhar renda extra pela internet. Venda produtos digitais, trabalhe pelo celular e construa seu negócio do zero sem aparecer. Tudo passo a passo, estruturado e acessível."
          background={{ variant: "glowing-orb" }}
          kpis={[
            { value: "100%", label: "Passo a Passo" },
            { value: "10+", label: "Módulos Completos" },
            { value: "Infinita", label: "Renda Potencial" }
          ]}
          enableKpiAnimation={true}
          tag="Comece Agora"
          tagIcon={Sparkles}
          buttons={[
            { text: "Garanta Sua Vaga Agora", href: "https://pay.kiwify.com.br/uK4dyOj?afid=oy8U0nGi" },
            { text: "Saiba Mais", href: "#about" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773369803551-3eddc9eh.jpg"
          imageAlt="Curso Método NH Online"
          mediaAnimation="slide-up"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="O Que é o Método NH?"
          description="Um sistema completo de educação digital criado para ensinar vendas online desde o básico. Se você nunca trabalhou com marketing digital, este método é perfeito para começar sua jornada de empreendimento digital."
          tag="Sobre o Curso"
          tagIcon={BookOpen}
          bulletPoints={[
            { title: "Estrutura Organizada", description: "Vários módulos bem definidos que mostram exatamente o que fazer para começar a vender online.", icon: CheckCircle },
            { title: "Para Iniciantes", description: "Feito para quem não tem experiência em marketing digital. Ensina tudo passo a passo desde o básico.", icon: Lightbulb },
            { title: "Foco em Resultados", description: "O objetivo principal é gerar renda pela internet através de vendas digitais e estratégias eficazes.", icon: Target }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773369803551-3eddc9eh.jpg"
          imageAlt="Método NH estruturado"
          mediaAnimation="slide-up"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[
            { text: "Começar Agora", href: "https://pay.kiwify.com.br/uK4dyOj?afid=oy8U0nGi" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentySeven
          title="Principais Vantagens"
          description="Descubra todos os benefícios do Método NH e por que milhares de pessoas escolhem este caminho para ganhar dinheiro online."
          tag="Benefícios"
          tagIcon={Star}
          features={[
            { id: "1", title: "Funciona pelo Celular", descriptions: ["Trabalhe usando apenas o celular e internet", "Sem necessidade de estrutura complexa", "Liberdade de trabalhar de qualquer lugar"], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773369803551-3eddc9eh.jpg", imageAlt: "Trabalhe pelo celular" },
            { id: "2", title: "Ganhe Dinheiro Online", descriptions: ["Gere renda pela internet através de vendas digitais", "Estratégias comprovadas de marketing", "Potencial ilimitado de ganhos"], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773369803552-4lba9yid.jpg", imageAlt: "Ganhos online" },
            { id: "3", title: "Não Precisa Aparecer", descriptions: ["Venda sem mostrar o rosto", "Mantenha sua privacidade", "Ideal para quem prefere trabalhar nos bastidores"], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773370089575-q22xgsum.png", imageAlt: "Venda anônima" },
            { id: "4", title: "Aprenda Afiliados", descriptions: ["Se afile a produtos digitais", "Venda pela Hotmart e outras plataformas", "Comissões por cada venda realizada"], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773369803552-4lba9yid.jpg", imageAlt: "Marketing de afiliados" },
            { id: "5", title: "Domina Anúncios Pagos", descriptions: ["Aprenda a fazer anúncios online profissionais", "Tráfego pago para aumentar vendas", "Estratégias de publicidade digital"], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773369803551-2jaqe3ol.png", imageAlt: "Anúncios digitais" },
            { id: "6", title: "Mentalidade de Sucesso", descriptions: ["Desenvolva a mentalidade empreendedora", "Aprenda disciplina e foco", "Construa hábitos de sucesso"], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773369803551-3eddc9eh.jpg", imageAlt: "Mentalidade empreendedora" }
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Comece Sua Jornada", href: "https://pay.kiwify.com.br/uK4dyOj?afid=oy8U0nGi" }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Por Que Escolher Método NH?"
          description="Números que falam por si sobre o impacto do método na vida dos alunos."
          tag="Estatísticas"
          metrics={[
            { id: "1", value: "50+", description: "Módulos Estruturados" },
            { id: "2", value: "100%", description: "Para Iniciantes" },
            { id: "3", value: "24/7", description: "Acesso Ilimitado" },
            { id: "4", value: "∞", description: "Renda Potencial" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="scale-rotate"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            { id: "1", name: "Maria Silva", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773370639900-2dmstzn8.webp", imageAlt: "retrato profissional homem empresário" },
            { id: "2", name: "João Santos", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773370692415-smcdn2ue.jpg", imageAlt: "retrato mulher profissional empresária" },
            { id: "3", name: "Ana Costa", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773370866241-2yi4z9dh.webp", imageAlt: "retrato homem jovem empreendedor" },
            { id: "4", name: "Pedro Oliveira", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773370945456-9mv5yjhz.webp", imageAlt: "mulher jovem profissional retrato" }
          ]}
          cardTitle="Milhares de Alunos Já Transformaram Suas Vidas com o Método NH"
          cardTag="Veja os Depoimentos"
          cardTagIcon={Heart}
          cardAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Perguntas Frequentes"
          description="Tire suas dúvidas sobre o Método NH e comece sua jornada com confiança."
          tag="Dúvidas Comuns"
          faqs={[
            { id: "1", title: "Preciso ter experiência em marketing digital?", content: "Não! O Método NH foi criado especificamente para iniciantes. Ensinamos tudo do zero, passo a passo. Se você nunca trabalhou com vendas online, este é o lugar perfeito para começar." },
            { id: "2", title: "Posso realmente trabalhar apenas com o celular?", content: "Sim! Uma das propostas principais do método é que você possa trabalhar usando apenas o celular e internet. Sem necessidade de computador, softwares complexos ou estrutura cara." },
            { id: "3", title: "Como funciona o sistema de afiliados?", content: "Você aprende a se afiliar a produtos digitais em plataformas como Hotmart. Quando alguém compra através de seu link, você recebe uma comissão. É simples, eficaz e totalmente escalável." },
            { id: "4", title: "Qual é o tempo de acesso ao curso?", content: "Você tem acesso ilimitado ao curso. Pode revisar o conteúdo quantas vezes quiser e no seu próprio ritmo. Sem prazos, sem pressão." },
            { id: "5", title: "Quanto tempo leva para começar a ganhar?", content: "Isso depende do seu empenho e dedicação. Alguns alunos começam a ver resultados em poucas semanas, enquanto outros levam alguns meses. O importante é seguir o passo a passo do método." },
            { id: "6", title: "Preciso investir muito dinheiro?", content: "O investimento inicial é mínimo. Você precisará apenas de um celular ou computador com internet. Alguns anúncios podem ter custos, mas começamos ensinando estratégias de baixo custo." }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          faqsAnimation="slide-up"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Pronto Para Começar?"
          description="Preencha o formulário abaixo e garanta sua vaga no Método NH. Estamos aqui para ajudá-lo a transformar sua vida através do empreendimento digital."
          inputs={[
            { name: "name", type: "text", placeholder: "Seu Nome Completo", required: true },
            { name: "email", type: "email", placeholder: "Seu Email", required: true }
          ]}
          textarea={{ name: "message", placeholder: "Me conte um pouco sobre você e seus objetivos", rows: 5, required: false }}
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3As64KAeySeJe9koWUQpVXoWwyP/uploaded-1773370089575-q22xgsum.png"
          imageAlt="Contato"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Enviar e Garantir Vaga"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Método NH"
          leftLink={{ text: "Política de Privacidade", href: "#" }}
          rightLink={{ text: "Termos de Serviço", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}
