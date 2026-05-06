"use client";

import React, { useEffect } from 'react';
import { 
  Rocket, 
  ChevronRight, 
  CheckCircle2, 
  ExternalLink, 
  Sparkles, 
  Github, 
  Cloud, 
  Cpu, 
  Wand2,
  Linkedin,
  Twitter,
  Link as LinkIcon,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { CodeBlock } from './CodeBlock';
import { StepCard } from './StepCard';
import { sequentialPrompts } from '@/lib/constants';

interface StepRendererProps {
  id: number;
  mounted: boolean;
  onNextStep: () => void;
  isLastStep: boolean;
}

export const StepRenderer = ({ id, mounted, onNextStep, isLastStep }: StepRendererProps) => {
  useEffect(() => {
    // Scroll content area back to top when step changes
    const contentArea = document.querySelector('section');
    if (contentArea) contentArea.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const nextStepButton = !isLastStep && (
    <div className="mt-10 pt-6 border-t border-[#30363D] flex justify-end">
      <button
        onClick={onNextStep}
        className="flex items-center gap-2 px-6 py-3 bg-[#238636] text-white rounded-full font-bold text-[14px] hover:bg-[#2ea043] transition-all shadow-lg hover:translate-x-1"
      >
        Étape suivante
        <ArrowRight size={18} />
      </button>
    </div>
  );

  switch (id) {
    case 1:
      return (
        <StepCard key="step1" number={1} title="Introduction de la thématique" icon={Rocket}>
          <div className="space-y-6">
            <div className="space-y-3">
              <p>
                Ce codelab explique comment prototyper <strong>rapidement une application fullstack</strong> à l&apos;aide de Google AI Studio, puis comment poursuivre son développement et intégrer de nouvelles fonctionnalités en utilisant un environnement de développement doté d&apos;agents IA, comme Antigravity.
              </p>
              <p>
                Vous expérimenterez le passage d&apos;une idée formulée en langage naturel à un prototype fonctionnel, puis à son évolution dans un IDE augmenté.
              </p>
            </div>

            <div className="border-t border-[#30363D] pt-6">
              <h4 className="text-[15px] font-bold text-[#fff] mb-4">Points abordés :</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-[13px] text-[#C9D1D9]">
                  <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                  <span>Prototypage Fullstack ultra-rapide avec <strong>Google AI Studio Apps</strong>.</span>
                </li>
                <li className="flex items-start gap-2 text-[13px] text-[#C9D1D9]">
                  <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                  <span>Déploiement continu vers <strong>GitHub</strong> et <strong>Cloud Run</strong> directement depuis l&apos;interface AI Studio.</span>
                </li>
                <li className="flex items-start gap-2 text-[13px] text-[#C9D1D9]">
                  <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                  <span>Transition vers l&apos;IDE <strong>Antigravity</strong> pour le développement assisté par agents.</span>
                </li>
                <li className="flex items-start gap-2 text-[13px] text-[#C9D1D9]">
                  <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                  <span>Configuration des <strong>Agent Skills</strong> pour spécialiser l&apos;intelligence de votre agent IA sur votre projet.</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-[#30363D] pt-6">
              <h4 className="text-[15px] font-bold text-[#fff] mb-4">Prérequis :</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-[13px] text-[#C9D1D9]">
                  <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                  <span>Un <strong>compte Google</strong> actif.</span>
                </li>
                <li className="flex items-start gap-2 text-[13px] text-[#C9D1D9]">
                  <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                  <span>Un <strong>compte GitHub</strong> personnel.</span>
                </li>
                <li className="flex items-start gap-2 text-[13px] text-[#C9D1D9]">
                  <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                  <span>Une connexion Internet stable.</span>
                </li>
                <li className="flex items-start gap-2 text-[13px] text-[#C9D1D9]">
                  <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                  <span>Aucune carte bancaire n&apos;est nécessaire pour cet atelier.</span>
                </li>
              </ul>
            </div>
            
            {nextStepButton}
          </div>
        </StepCard>
      );
    case 2:
      return (
        <StepCard key="step2" number={2} title="Accès à AI Studio et configuration de la facturation" icon={Wand2}>
          <p>
            Pour développer avec les outils Google Cloud, une clé API associée à un compte de facturation est nécessaire.
          </p>
          <ul className="space-y-3 mt-4 mb-2">
            <li className="flex items-start gap-2">
              <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
              <span>Accédez à <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer">Google AI Studio</a> et connectez-vous avec votre compte Google.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
              <span>Pour cet atelier, des <strong>crédits Cloud d&apos;une valeur de 5 $ (valides 180 jours)</strong> sont fournis afin de configurer un compte de facturation sans requérir de carte bancaire.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
              <span>Cliquez sur ce lien pour réclamer les crédits : <a href="https://trygcp.dev/claim/deveco-gdg-2fc0aaeadfd" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">https://trygcp.dev/claim/deveco-gdg-2fc0aaeadfd <ExternalLink size={12}/></a>.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
              <span>Suivez les instructions détaillées dans <a href="https://youtu.be/B2Za4t653dw" target="_blank" rel="noreferrer">cette vidéo</a>.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
              <span>Liez votre projet Cloud à une clé API dans AI Studio.</span>
            </li>
          </ul>
          <div className="mt-6 p-4 bg-[#161B22] border border-[#238636]/30 rounded-[8px] flex items-start gap-3">
            <CheckCircle2 className="flex-shrink-0 mt-0.5 text-[#238636]" size={18} />
            <div className="text-[13px] text-[#C9D1D9]">
              Une fois vos crédits activés, félicitations ! Vous pouvez désormais lier votre projet Cloud à une clé API dans AI Studio.
            </div>
          </div>
          {nextStepButton}
        </StepCard>
      );
    case 3:
      return (
        <StepCard key="step3" number={3} title="Prototype avec AI Studio" icon={Sparkles}>
          <p className="mb-4 text-[14px] leading-[1.6]">
            <strong>Note :</strong> Pour cet atelier, on va s&apos;exercer à prototyper ce projet qui porte sur les spécifications suivantes, ceci servira comme guide pour vos idées futures :
          </p>

          <div className="bg-[rgba(88,166,255,0.05)] border border-[#58A6FF]/30 rounded-[8px] p-5 my-6">
            <h4 className="font-semibold text-[#58A6FF] mb-3 text-[14px]">Spécifications du projet</h4>
            <div className="space-y-3 text-[13px] leading-[1.5] text-[#C9D1D9]">
              <p><strong>Titre :</strong> Gestion de dépenses individuelle mensuelle.</p>
              <p><strong>Contexte :</strong> Beaucoup de personnes, salariées ou non, ont du mal à suivre leurs dépenses mensuelles et à épargner efficacement, faute d&apos;outils simples et adaptés à l&apos;utilisation quotidienne et aux réalités africaines.</p>
              <p><strong>Objectif :</strong> Développer un prototype qui aide à planifier son budget pour chaque mois, suivre ses dépenses en temps réel et appliquer des méthodes financières efficaces pour mieux gérer son argent mensuellement, économiser, éviter les imprévus et savoir précisément à quoi a servi son revenu mensuel.</p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="p-4 bg-[rgba(59,130,246,0.05)] border-l-4 border-[#3b82f6] rounded-r-[8px]">
              <p className="text-[14px] leading-[1.6] mb-3 font-medium text-[#fff]">💡 Astuce : Ingénierie de Prompt</p>
              <p className="text-[13px] leading-[1.6] text-[#C9D1D9]">
                Avant de commencer le prototypage, il est essentiel d&apos;élaborer un prompt efficace (l&apos;instruction à donner à l&apos;agent IA). Plus votre prompt est précis, meilleur sera le résultat. N&apos;hésitez pas à approfondir vos connaissances sur les <a href="https://colab.research.google.com/drive/1ZfEWk-eK36TU8rTsE4gqyVFSBHywKJ19" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">techniques d&apos;ingénierie de prompt avec Gemini</a>.
              </p>
              <p className="text-[13px] leading-[1.6] text-[#C9D1D9] mt-3">
                Puisque nous disposons déjà des spécifications du projet, vous pouvez utiliser un chatbot comme <strong>Gemini</strong> ou <strong>ChatGPT</strong> pour générer un prompt structuré. 
              </p>
              <p className="text-[13px] leading-[1.6] text-[#C9D1D9] mt-2 italic border-t border-[#30363D] pt-2">
                <strong>Méthode préconisée :</strong> Rendez-vous sur <a href="https://gemini.google.com/" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">Gemini</a> et envoyez : <em>&quot;Vous êtes un expert produit senior. Rédigez un prompt détaillé pour prototyper ce projet sur Google AI Studio Apps en vous basant sur ces spécifications : [coller les spécifications du projet ci-dessus]&quot;</em>. Après que le chatbot vous ait donné ce prompt, faites un follow-up avec un autre prompt : <em>&quot;Maintenant, scindez ces prompts séquentiels (Chain-of-Prompting) selon les features et pages de l&apos;application.&quot;</em>
              </p>
            </div>
          </div>

          <div className="p-4 bg-[rgba(240,246,252,0.05)] border border-[#30363D] rounded-[8px] my-6">
            <p className="text-[13px] leading-[1.6] text-[#C9D1D9]">
              Pour le développement d&apos;applications full-stack complexes, les agents IA peuvent parfois avoir du mal à générer l&apos;intégralité du code correctement en un seul prompt, contrairement à des sites plus simples comme des landing pages, des sites vitrines, des portfolios ou des boutiques e-commerce basiques.
            </p>
          </div>

          <div className="space-y-6 mt-10 p-6 bg-[rgba(240,246,252,0.03)] border border-[#30363D] rounded-[12px]">
            <h4 className="font-bold text-[#fff] text-[16px]">Configuration de l&apos;environnement AI Studio :</h4>
            
            <div className="space-y-4 text-[13px] leading-[1.6] text-[#C9D1D9]">
              <p>
                Maintenant que vous avez votre prompt, rendez-vous sur Google AI Studio dans la section <a href="https://aistudio.google.com/apps" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline font-semibold">Build</a> pour démarrer la création.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#30363D] flex items-center justify-center text-[11px] font-bold text-[#C9D1D9]">1</div>
                  <p>Dans la zone de texte, collez notre prompt généré ci-dessus.</p>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#30363D] flex items-center justify-center text-[11px] font-bold text-[#C9D1D9]">2</div>
                  <div className="flex-1">
                    <p className="mb-2">Sélectionnez le modèle <strong>Gemini 3.1 Pro Preview</strong> ou <strong>Gemini 3.1 Flash Preview</strong> dans le menu déroulant à droite.</p>
                    <p className="text-[12px] opacity-80 italic">Note : Les modèles <strong>Pro</strong> sont plus performants (mais plus gourmands en tokens car ils prennent du temps en raisonnement) que les modèles <strong>Flash</strong>. Je recommande <strong>Gemini 3.1 Pro Preview</strong> pour l&apos;exécution de ce premier prompt, puis d&apos;utiliser les modèles <strong>Flash</strong> pour les itérations suivantes car ils sont plus rapides.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#30363D] flex items-center justify-center text-[11px] font-bold text-[#C9D1D9]">3</div>
                  <p>Choisissez le framework souhaité. Je vais opter pour <strong>Angular</strong> (celui avec lequel je suis le plus familier), mais vous pouvez choisir <strong>React</strong> ou <strong>Next.js</strong> selon votre préférence.</p>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#30363D] flex items-center justify-center text-[11px] font-bold text-[#C9D1D9]">4</div>
                  <p>En dessous de la zone de texte pour insérer le prompt, vous pouvez activer explicitement l&apos;option <strong>&quot;Add database and auth&quot;</strong>, mais AI Studio pourrait aussi l&apos;activer automatiquement en analysant votre prompt. Notez qu&apos;AI Studio utilise <strong>Firebase</strong> comme service backend pour gérer vos données et l&apos;authentification.</p>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#30363D] flex items-center justify-center text-[11px] font-bold text-[#C9D1D9]">5</div>
                  <div>
                    <p className="mb-2">Cliquez sur <strong>&quot;Build&quot;</strong> dans la zone de prompt ou utilisez <strong>Ctrl + Entrée</strong> pour lancer l&apos;exécution.</p>
                    <p className="text-[12px] opacity-80">Note : Ce processus peut prendre entre 3 et 5 minutes avec le modèle Pro. Durant la génération, AI Studio vous demandera d&apos;accepter les conditions de Firebase et vous proposera ensuite 5 variantes de design (UI) : à vous de sélectionner celle qui vous plaît le plus !</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#30363D] flex items-center justify-center text-[11px] font-bold text-[#C9D1D9]">6</div>
                  <p>Une fois l&apos;application générée, testez-la et apportez des modifications si nécessaire. Dès que vous êtes satisfait du résultat, passez à l&apos;étape suivante pour apprendre à publier votre code sur <strong>GitHub</strong> et déployer l&apos;application sur Internet.</p>
                </div>
              </div>
            </div>
          </div>

          <h4 className="font-bold text-[#fff] mt-10 mb-4 text-[16px]">Approche par &quot;Chain-of-Prompting&quot;</h4>
          <p className="text-[13px] text-[#C9D1D9] mb-6">
            Ci-dessous une série de prompts séquentiels pour notre application PesaFlow obtenu selon les recommandations mentionnées ci-haut.
          </p>

          <div className="space-y-10">
            {sequentialPrompts.map((p, index) => (
              <div key={index} className="space-y-3">
                <h5 className="text-[14px] font-bold text-[#58A6FF] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#58A6FF]/10 text-[#58A6FF] flex items-center justify-center text-[11px] border border-[#58A6FF]/30">
                    {index + 1}
                  </span>
                  {p.title}
                </h5>
                <CodeBlock code={p.code} showPreview={true} />
              </div>
            ))}
          </div>

          {nextStepButton}
        </StepCard>
      );
    case 4:
      return (
        <StepCard key="step4" number={4} title="Push sur GitHub" icon={Github}>
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <h4 className="text-[14px] font-bold text-[#fff] flex items-center gap-2">
                <span className="text-[#8B949E]">1.</span> Vérifier l&apos;application
              </h4>
              <p className="text-[13px] leading-[1.5]">
                Assurez-vous que le projet PesaFlow marche comme souhaité. Vérifiez que le code généré fonctionne correctement dans le panneau de prévisualisation.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-[14px] font-bold text-[#fff] flex items-center gap-2">
                <span className="text-[#8B949E]">2.</span> Connecter GitHub à Google AI Studio
              </h4>
              <p className="text-[13px] leading-[1.5]">
                L&apos;intégration directe facilite le transfert sans téléchargement manuel.
              </p>
              <ul className="list-disc list-inside text-[13px] text-[#C9D1D9] space-y-1 ml-4 mt-1">
                <li>Localisez l&apos;icône GitHub (généralement située en haut à droite sur le bouton <strong>&quot;Publish&quot;</strong>, entre les boutons &quot;share&quot; et de &quot;settings&quot;).</li>
                <li>Cliquez sur <strong>&quot;Sign to GitHub to continue&quot;</strong>.</li>
                <li>Une fenêtre contextuelle vous demandera de vous connecter à votre compte GitHub.</li>
                <li>Autorisez l&apos;accès en cliquant sur <strong>&quot;Install and Authorize&quot;</strong> pour l&apos;application Google AI Studio.</li>
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-[14px] font-bold text-[#fff] flex items-center gap-2">
                <span className="text-[#8B949E]">3.</span> Créer le dépôt (Repository)
              </h4>
              <p className="text-[13px] leading-[1.5]">
                Une fois connecté, vous devez configurer l&apos;endroit où le code sera stocké.
              </p>
              <ul className="list-disc list-inside text-[13px] text-[#C9D1D9] space-y-1 ml-4 mt-1">
                <li>Donnez un nom et une description à votre nouveau dépôt GitHub.</li>
                <li>Choisissez la visibilité : <strong>Public</strong> ou <strong>Privé</strong>.</li>
                <li>Cliquez sur <strong>&quot;Create git repo&quot;</strong> pour initialiser le dépôt sur votre profil GitHub.</li>
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-[14px] font-bold text-[#fff] flex items-center gap-2">
                <span className="text-[#8B949E]">4.</span> Transférer le code (Stage & Commit)
              </h4>
              <p className="text-[13px] leading-[1.5]">
                Après la création du dépôt, il faut envoyer les fichiers.
              </p>
              <ul className="list-disc list-inside text-[13px] text-[#C9D1D9] space-y-1 ml-4 mt-1">
                <li>Le panneau GitHub affichera la liste des fichiers modifiés.</li>
                <li>Cliquer sur <strong>&quot;Stage and commit all changes&quot;</strong> pour envoyer le code vers GitHub.</li>
                <li><strong>Attention :</strong> AI Studio assurera que les clés API (comme la clé Gemini) ne sont pas incluses dans les fichiers publics avant de valider, mais il faudra le vérifier manuellement.</li>
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-[14px] font-bold text-[#fff] flex items-center gap-2">
                <span className="text-[#8B949E]">5.</span> Vérifier sur GitHub
              </h4>
              <p className="text-[13px] leading-[1.5]">
                Une fois le processus terminé, un lien direct vers le nouveau dépôt apparaîtra.
              </p>
            </div>
          </div>
          {nextStepButton}
        </StepCard>
      );
    case 5:
      return (
        <StepCard key="step5" number={5} title="Déployer sur Cloud Run" icon={Cloud}>
          <div className="space-y-4">
            <p className="text-[14px] leading-[1.6]">
              Dans AI Studio haut droit, cliquez sur le bouton <strong>&quot;Publish&quot;</strong>, puis sur <strong>&quot;Get started&quot;</strong>.
            </p>
            <p className="text-[14px] leading-[1.6]">
              Sélectionnez le projet que vous avez lié avec votre compte facturation et cliquez ensuite <strong>&quot;Publish app&quot;</strong> en bas du panel.
            </p>
            <div className="p-4 bg-[rgba(88,166,255,0.05)] border border-[#58A6FF]/20 rounded-[8px] flex items-start gap-3">
              <Sparkles size={18} className="text-[#58A6FF] shrink-0 mt-0.5" />
              <p className="text-[13px] text-[#C9D1D9] m-0">
                AI Studio fera le reste et vous donnera le lien public pour accéder à votre application.
              </p>
            </div>
          </div>
          {nextStepButton}
        </StepCard>
      );
    case 6:
      return (
        <StepCard key="step6" number={6} title="Codage agentique" icon={Cpu}>
          <div className="space-y-6">
            <div className="p-4 bg-[rgba(59,130,246,0.05)] border-l-4 border-[#3b82f6] rounded-r-[8px]">
              <p className="text-[13px] leading-[1.6] text-[#C9D1D9]">
                Le <strong>codage agentique</strong> se différencie du simple <em>vibe coding</em> en vous permettant d&apos;interagir directement avec l&apos;agent IA et de diriger précisément ses actions. La plupart des IDEs modernes offrent aujourd&apos;hui cette capacité, tels que VS Code (avec Copilot), Cursor, Claude Code, ou encore OpenAI Codex. Dans le cadre de cet atelier, nous allons explorer et mettre en pratique cette approche avec <strong>Antigravity</strong> de Google.
              </p>
            </div>

            <div className="bg-[rgba(88,166,255,0.05)] border border-[#58A6FF]/20 rounded-[8px] p-5 space-y-3">
              <h4 className="text-[15px] font-bold text-[#fff] flex items-center gap-2">
                Pourquoi Antigravity ?
              </h4>
              <p className="text-[13px] leading-[1.6] text-[#C9D1D9]">
                Alors qu&apos;AI Studio est idéal pour générer un premier prototype complet à partir d&apos;une idée (approche <em>&quot;Top-Down&quot;</em>), <strong>Antigravity</strong> est un IDE assisté par agents conçu pour l&apos;itération réelle et le développement professionnel. 
              </p>
              <p className="text-[13px] leading-[1.6] text-[#C9D1D9]">
                Là où AI Studio génère une structure initiale, Antigravity travaille directement sur vos fichiers locaux, comprend votre codebase existante et vous accompagne comme un pair-programmeur autonome (Agentique) capable de planifier, coder et valider des changements complexes tout en vous laissant le contrôle total.
              </p>
              <p className="text-[13px] leading-[1.6] text-[#C9D1D9]">
                De plus, Antigravity vous donne accès à une large gamme de modèles en plus de Gemini Agent : <strong>Gemini 3.1 Pro, Gemini 3 Flash, Claude Sonnet &amp; Opus 4.6, gpt-oss-120b</strong>, etc. Vous bénéficiez d&apos;un quota quotidien raisonnable, même sans abonnement Google One.
              </p>
            </div>

            <ul className="space-y-3 mt-2 ml-1 text-[#C9D1D9]">
              <li className="flex items-start gap-2 text-[14px]">
                <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                <span>Téléchargez et installez Antigravity via ce lien : <a href="https://antigravity.google/" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">https://antigravity.google/</a>.</span>
              </li>
              <li className="flex items-start gap-2 text-[14px]">
                <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                <span>Ouvrez l&apos;IDE Antigravity.</span>
              </li>
              <li className="flex items-start gap-2 text-[14px]">
                <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                <span>Connectez-vous en utilisant votre <strong>compte Google</strong> plutôt que le projet de facturation, car ce dernier est réservé aux comptes d&apos;entreprise.</span>
              </li>
              <li className="flex items-start gap-2 text-[14px]">
                <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                <span>Importez le projet (pesaflow) depuis GitHub.</span>
              </li>
              <li className="flex items-start gap-2 text-[13px] leading-[1.6]">
                <ChevronRight className="flex-shrink-0 text-[#58A6FF] mt-0.5" size={16} />
                <span>
                  Ouvrez l&apos;agent IA intégré. Ici, vous pouvez alors commencer à intégrer les modifications ou utiliser cet Agent comme un co-programmeur plutôt que de laisser l&apos;IA tout faire (comme c&apos;était le cas avec AI Studio). Ici, j&apos;ai accès à tous les fichiers de mon code, donc je peux l&apos;optimiser.
                </span>
              </li>
            </ul>

            <div className="bg-[rgba(88,166,255,0.05)] border border-[#58A6FF]/20 rounded-[8px] p-5">
              <h4 className="text-[14px] font-bold text-[#fff] mb-4">On va donc tester cet agent avec ce prompt :</h4>
              
              <div className="space-y-3">
                <div className="text-[11px] uppercase font-bold text-[#58A6FF] tracking-wider px-2 py-0.5 bg-[#58A6FF]/10 rounded w-fit">Tâche agentique à demander</div>
                <CodeBlock 
                  code={`"Dites-moi de quoi ce projet s'agit-il, review tout ce codebase et suggérez un plan d'amélioration avec de probables fonctionnalités à implémenter. Faites un plan d'implémentation."`} 
                  showPreview={false}
                />
              </div>
            </div>

            <div className="border-t border-[#30363D] pt-8 space-y-6">
              <h4 className="text-[18px] font-bold text-[#fff] tracking-tight">Configuration d&apos;un projet dans IDE Antigravity</h4>
              <p className="text-[14px] leading-[1.6]">
                Que vous démarriez un projet de zéro (<em>from scratch</em>) ou que vous importiez une application existante dans Antigravity (ou tout autre outil de codage agentique), la mise en place du contexte de l&apos;environnement est l&apos;étape la plus importante. Pour y parvenir, cette configuration repose généralement sur trois piliers fondamentaux : les Règles (Rules), les Compétences (Skills) et les MCP (Model Context Protocol).
              </p>
              <p className="text-[14px] leading-[1.6]">
                Antigravity utilisant un Agent de codage IA, la clé du succès réside dans la façon dont nous allons lui fournir ce <strong>contexte</strong> pour que lui-même puisse orchestrer l&apos;architecture et la configuration du projet au lieu que nous ayons à le faire manuellement.
              </p>

              {/* 1. Rules */}
              <div className="space-y-4">
                <h5 className="text-[15px] font-bold text-[#58A6FF]">Étape 1 : Définir les Règles (Rules)</h5>
                <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                  Les <a href="https://antigravity.google/docs/rules-workflows" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline"><strong>Rules d&apos;Antigravity</strong></a> dictent à l&apos;Agent IA vos conventions de code, l&apos;architecture de votre projet et vos préférences métier. Elles garantissent que l&apos;IA ne génère pas de code générique, mais du code parfaitement adapté à votre application.
                </p>
                
                <div className="p-4 bg-[rgba(59,130,246,0.05)] border-l-4 border-[#3b82f6] rounded-r-[8px]">
                  <p className="text-[13px] font-semibold text-[#fff] mb-2">Prompt:</p>
                  <CodeBlock 
                    code={`"Agis en tant qu'architecte logiciel. Crée un fichier de règles Antigravity pour notre projet de gestion de dépenses. Les règles doivent imposer l'utilisation d'Angular (Standalone components, Signals, Control Flow), d'AngularFire pour le backend, et d'Angular Material pour l'UI. Ajoute une règle métier précisant que l'application est conçue pour les réalités africaines (firestore offline capability, gestion multidevise, offline-first pour les connexions instables, et focus sur l'épargne d'urgence) et voici la structure des dossiers à suivre :
1. src/app:
- core (models, services (auth, firestore, storage))
- pages
- features (shared, helpers)"`} 
                    showPreview={false} 
                  />
                </div>
                <p className="text-[13px] text-[#8B949E]">
                  L&apos;Agent générera alors un fichier de règles (souvent nommé <code className="text-[#79C0FF]">.antigravity/rules</code>) contenant ces directives pour guider ses futures générations de code.
                </p>
              </div>

              {/* 2. Official Skills */}
              <div className="space-y-4 border-t border-[#30363D] pt-6">
                <h5 className="text-[15px] font-bold text-[#58A6FF]">Étape 2 : Installer les Skills Officielles</h5>
                <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                  Les <strong>Skills</strong> (Compétences) permettent à l&apos;Agent IA de comprendre en profondeur les bibliothèques que vous utilisez en lui donnant accès à la documentation officielle la plus récente. Ce sont des modules de connaissances que l&apos;agent ingère pour comprendre les spécificités d&apos;un framework à jour, évitant ainsi les hallucinations.
                </p>
                <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                  Comme on utilise Angular et Firebase, ces bibliothèques/frameworks disposent de leurs Skills officiels.
                </p>
                <p className="text-[13px] text-[#8B949E] italic">
                  Note : vous pouvez consulter les sites officiels des stacks que vous utilisez pour savoir s&apos;ils ont déjà des skills officiels fournis par cette technologie.
                </p>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-[13px] font-semibold text-[#fff]">2.1 Skill Angular</p>
                    <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                      L&apos;équipe Angular fournit <a href="https://angular.dev/ai/agent-skills" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">un skill officiel</a> pour les agents IA. Il permet à Antigravity de comprendre les dernières APIs comme les Signals et le Control Flow.
                    </p>
                  </div>
                  
                  <div className="pt-2">
                    <p className="text-[13px] font-semibold text-[#fff]">2.2 Skill Firebase</p>
                    <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                      De même, Firebase dispose de <a href="https://firebase.google.com/docs/ai-assistance/agent-skills" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">skills</a> pour que l&apos;IA implémente correctement l&apos;authentification, Firestore et bien d&apos;autres produits de Firebase.
                    </p>
                  </div>

                  <div className="p-4 bg-[rgba(59,130,246,0.05)] border-l-4 border-[#3b82f6] rounded-r-[8px] mt-4">
                    <p className="text-[13px] font-semibold text-[#fff] mb-2">Prompt:</p>
                    <CodeBlock code={`"Installe et active les Agent Skills officiels pour ce projet. Récupère le skill Angular via https://angular.dev/ai/agent-skills et le skill Firebase via https://firebase.google.com/docs/ai-assistance/agent-skills."`} showPreview={false} />
                  </div>
                </div>
              </div>

              {/* 3. Custom Skills */}
              <div className="space-y-4 border-t border-[#30363D] pt-6">
                <h5 className="text-[15px] font-bold text-[#58A6FF]">Étape 3 : Créer des Custom Skills</h5>
                <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                  Parfois, certaines bibliothèques (ou sous-parties spécifiques) n&apos;ont pas encore de Skill officielle. Les skills officiels globaux ne suffisent pas pour des bibliothèques spécifiques que l&apos;on aimerait ajouter dans ce projet. Nous allons donc demander à l&apos;Agent de créer deux fichiers <code className="text-[#79C0FF]">skill.md</code> personnalisés pour Angular Material et AngularFire, contenant les références directes vers la documentation.
                </p>

                {/* 3.1 Angular Material */}
                <div className="space-y-4 pt-2">
                  <h6 className="text-[14px] font-bold text-[#fff]">3.1 Custom Skill pour Angular Material</h6>
                  <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                    Nous allons créer une skill pour que l&apos;Agent sache exactement où trouver les <a href="https://material.angular.dev/guides" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">guides Angular Material</a>.
                  </p>
                  
                  <div className="p-4 bg-[rgba(59,130,246,0.05)] border-l-4 border-[#3b82f6] rounded-r-[8px]">
                    <p className="text-[13px] font-semibold text-[#fff] mb-2">Prompt:</p>
                    <CodeBlock 
                      code={`"Crée un fichier de custom skill nommé .antigravity/skills/angular-material/skill.md. Ce fichier doit définir la compétence 'Angular Material' et lister les composants avec leurs références documentaires pour m'aider à concevoir l'UI du tracker de dépenses. Utilise ce contexte pour le contenu généré par l'IA :\n\n# Skill: Angular Material\nDescription: Références documentaires pour les composants UI d'Angular Material.\nDocumentation de base: https://material.angular.dev/guides\n\n## Composants pris en charge :\n- [Autocomplete](https://material.angular.dev/components/autocomplete/overview)\n- [Badge](https://material.angular.dev/components/badge/overview)\n- [Bottom Sheet](https://material.angular.dev/components/bottom-sheet/overview)\n- [Button](https://material.angular.dev/components/button/overview)\n- [Button Toggle](https://material.angular.dev/components/button-toggle/overview)\n- [Card](https://material.angular.dev/components/card/overview)\n- [Checkbox](https://material.angular.dev/components/checkbox/overview)\n- [Chips](https://material.angular.dev/components/chips/overview)\n- [Core](https://material.angular.dev/guide/core)\n- [Datepicker](https://material.angular.dev/components/datepicker/overview)\n- [Dialog](https://material.angular.dev/components/dialog/overview)\n- [Divider](https://material.angular.dev/components/divider/overview)\n- [Expansion Panel](https://material.angular.dev/components/expansion/overview)\n- [Form Field](https://material.angular.dev/components/form-field/overview)\n- [Grid List](https://material.angular.dev/components/grid-list/overview)\n- [Icon](https://material.angular.dev/components/icon/overview)\n- [Input](https://material.angular.dev/components/input/overview)\n- [List](https://material.angular.dev/components/list/overview)\n- [Menu](https://material.angular.dev/components/menu/overview)\n- [Paginator](https://material.angular.dev/components/paginator/overview)\n- [Progress Bar](https://material.angular.dev/components/progress-bar/overview)\n- [Progress Spinner](https://material.angular.dev/components/progress-spinner/overview)\n- [Radio Button](https://material.angular.dev/components/radio/overview)\n- [Ripples](https://material.angular.dev/guide/elevation)\n- [Select](https://material.angular.dev/components/select/overview)\n- [Sidenav](https://material.angular.dev/components/sidenav/overview)\n- [Slide Toggle](https://material.angular.dev/components/slide-toggle/overview)\n- [Slider](https://material.angular.dev/components/slider/overview)\n- [Snackbar](https://material.angular.dev/components/snack-bar/overview)\n- [Sort Header](https://material.angular.dev/components/sort/overview)\n- [Stepper](https://material.angular.dev/components/stepper/overview)\n- [Table](https://material.angular.dev/components/table/overview)\n- [Tabs](https://material.angular.dev/components/tabs/overview)\n- [Timepicker](https://material.angular.dev/components/timepicker/overview) (Note: via bibliothèques tierces ou version récente)\n- [Toolbar](https://material.angular.dev/components/toolbar/overview)\n- [Tooltip](https://material.angular.dev/components/tooltip/overview)\n- [Tree](https://material.angular.dev/components/tree/overview)"`} 
                      showPreview={true} 
                    />
                  </div>
                </div>

                {/* 3.2 AngularFire */}
                <div className="space-y-4 pt-4 border-t border-[#30363D]">
                  <h6 className="text-[14px] font-bold text-[#fff]">3.2 Custom Skill pour AngularFire</h6>
                  <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                    Nous devons faire de même pour le <a href="https://github.com/angular/angularfire/blob/main/README.md#developer-guide" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">Developer Guide d&apos;AngularFire</a>.
                  </p>
                  
                  <div className="p-4 bg-[rgba(59,130,246,0.05)] border-l-4 border-[#3b82f6] rounded-r-[8px]">
                    <p className="text-[13px] font-semibold text-[#fff] mb-2">Prompt:</p>
                    <CodeBlock 
                      code={`"Crée un fichier de custom skill nommé .antigravity/skills/angularfire/skill.md. Documente les liens essentiels du dépôt GitHub pour que tu saches comment implémenter Firebase dans notre app de budget. Tu peux te servir de ces données comme contexte :\n\n# Skill: AngularFire\nDescription: Guide développeur pour l'intégration de Firebase avec Angular.\nDocumentation de base: https://github.com/angular/angularfire/blob/main/README.md#developer-guide\n\n## Modules Firebase :\n- **Authentification** : [Lien vers la doc Auth](https://github.com/angular/angularfire/blob/main/docs/auth.md)\n- **Firestore** : [Lien vers la doc Firestore](https://github.com/angular/angularfire/blob/main/docs/firestore.md)\n- **Storage** : [Lien vers la doc Storage](https://github.com/angular/angularfire/blob/main/docs/storage.md)\n- **Messaging** : [Lien vers la doc Messaging](https://github.com/angular/angularfire/blob/main/docs/messaging.md)\n- **Performance** : [Lien vers la doc Performance](https://github.com/angular/angularfire/blob/main/docs/performance.md)"`} 
                      showPreview={true} 
                    />
                  </div>
                </div>

                {/* 4. MCP */}
                <div className="space-y-4 pt-4 border-t border-[#30363D]">
                  <h5 className="text-[15px] font-bold text-[#58A6FF]">Étape 4 : Configurer le MCP (Model Context Protocol)</h5>
                  
                  <div className="space-y-3">
                    <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                      Le <strong>Model Context Protocol (MCP)</strong> est une architecture ouverte qui permet à notre agent IA de se connecter à des outils externes, d&apos;exécuter des requêtes réseau, ou de lire des données en direct. C&apos;est le pont qui permet à l&apos;IA d&apos;interagir avec des services tiers de manière standardisée.
                    </p>
                    <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                      Pour notre application de gestion de budget (particulièrement en Afrique où plusieurs devises coexistent : Franc CFA, CDF, RWF, USD, etc.), il est crucial d&apos;avoir des taux de change à jour. De plus, nous souhaitons que l&apos;IA puisse gérer nos tickets de développement directement.
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">Nous allons connecter deux serveurs MCP :</p>
                    <ul className="list-disc list-inside ml-4 space-y-1 text-[13px] text-[#C9D1D9]">
                      <li><strong>Un MCP HTTP :</strong> Pour interroger une API de taux de change (Devises).</li>
                      <li><strong>Un MCP GitHub :</strong> Pour lire et créer des tickets (Issues) directement depuis Antigravity.</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-[rgba(59,130,246,0.05)] border-l-4 border-[#3b82f6] rounded-r-[8px] mt-4">
                    <p className="text-[13px] font-semibold text-[#fff] mb-2">Prompt:</p>
                    <CodeBlock 
                      code={`"Configure le Model Context Protocol (MCP) pour notre projet. Installe un serveur MCP HTTP qui te permettra d'interroger des APIs publiques de taux de change (très important pour nos utilisateurs gérant plusieurs devises africaines comme le CDF, le RWF, le Franc CFA et l'USD). Ensuite, installe et configure le serveur MCP GitHub avec mon token d'accès. Vérifie la connexion en créant un premier ticket GitHub intitulé 'Initialisation de la structure du projet Angular' et interroge un taux de change USD vers XOF (Franc CFA) ou CDF pour tester le serveur HTTP."`} 
                      showPreview={false} 
                    />
                  </div>
                </div>

                {/* 5. Test de la configuration */}
                <div className="space-y-4 pt-4 border-t border-[#30363D]">
                  <h5 className="text-[15px] font-bold text-[#58A6FF]">Étape 5 : Test de la configuration globale</h5>
                  <p className="text-[13px] text-[#C9D1D9] leading-[1.6]">
                    Si la configuration de votre environnement (Rules, Skills et MCP) a été effectuée avec succès, l&apos;agent Antigravity doit désormais être capable d&apos;orchestrer des changements complexes en respectant vos conventions et en utilisant ses nouveaux outils.
                  </p>
                  
                  <div className="p-4 bg-[rgba(59,130,246,0.05)] border-l-4 border-[#3b82f6] rounded-r-[8px]">
                    <p className="text-[13px] font-semibold text-[#fff] mb-2">Prompt:</p>
                    <CodeBlock 
                      code={`"Désormais, installe la bibliothèque Angular Material pour notre interface (et supprime toute autre librairie UI existante du package.json). Installe ensuite AngularFire pour le backend en veillant à importer les fonctions depuis '@angular/fire' plutôt que le SDK Firebase natif. Active explicitement la fonctionnalité Firestore Offline Capability pour assurer la persistance des données même sans connexion. Enfin, ajoute le package @angular/pwa et configure les fonctionnalités PWA pour que l'application soit totalement fonctionnelle en mode offline, et intègre le support multidevise (USD, CDF, RWF et XOF) en utilisant le serveur MCP pour les taux de change."`} 
                      showPreview={false} 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {nextStepButton}
        </StepCard>
      );
    case 7:
      return (
        <StepCard key="step7" number={7} title="Déploiement avec Antigravity" icon={CheckCircle2}>
          <div className="space-y-6">
            <div className="bg-[rgba(88,166,255,0.05)] border border-[#58A6FF]/20 rounded-[8px] p-5">
              <h4 className="text-[14px] font-bold text-[#fff] mb-2 text-center uppercase tracking-wider">Déploiement avec Antigravity (GitHub et Cloud Run)</h4>
              <p className="text-[13px] leading-[1.6] text-center text-[#C9D1D9]">
                Ce processus utilise les capacités de l&apos;agent Antigravity pour planifier, générer et exécuter automatiquement les scripts de provisionnement et de déploiement sur GitHub et Google Cloud.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-[15px] font-bold text-[#58A6FF] flex items-center gap-2">
                <span className="text-[#8B949E]">1.</span> Déploiement sur GitHub
              </h4>
              <p className="text-[14px] leading-[1.6]">
                Commencez par connecter votre compte GitHub. Sur l&apos;Agent, tapez le prompt :
              </p>
              <CodeBlock code={`"Déployer les modifications sur GitHub"`} showPreview={false} />
              <p className="text-[13px] text-[#8B949E]">
                Et acceptez les autorisations des commandes bash ou shell demandées par l&apos;agent.
              </p>
            </div>

            <div className="border-t border-[#30363D] pt-6 space-y-5">
              <h4 className="text-[15px] font-bold text-[#58A6FF] flex items-center gap-2">
                <span className="text-[#8B949E]">2.</span> Redéployer sur Cloud Run via Antigravity
              </h4>

              <div className="space-y-4 text-[13px] leading-[1.6] text-[#C9D1D9]">
                <div className="space-y-2">
                  <p><strong>Step 1 : Accéder au gestionnaire d&apos;agents</strong> (Fournir les instructions de déploiement)</p>
                  <div className="ml-4 space-y-2">
                    <p>Vérifiez que l&apos;agent est en mode <strong>Planning</strong>. Saisissez une instruction explicite pour initier le déploiement.</p>
                    <p className="italic text-[#8B949E] underline">Exemple de prompt :</p>
                    <CodeBlock 
                      code={`"Génère un script shell pour redéployer l'application PesaFlow sur Google Cloud Run. Le script doit s'assurer que les API nécessaires sont activées, construire l'image du conteneur et exécuter le déploiement."`} 
                      showPreview={false}
                    />
                    <p>Cliquez sur le bouton d&apos;envoi.</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p><strong>Step 2 : Examiner et valider le plan d&apos;implémentation</strong></p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>L&apos;agent génère une liste de tâches et un plan d&apos;implémentation détaillé.</li>
                    <li>Cliquez sur la ligne <strong>Task</strong> ou sur le plan d&apos;implémentation pour lire les détails.</li>
                    <li>Vérifiez les variables définies par l&apos;agent (ID du projet Google Cloud, région de déploiement, noms des services).</li>
                    <li>Cliquez sur <strong>Proceed</strong> pour autoriser l&apos;agent à démarrer le processus.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <p><strong>Step 3 : Exécuter et surveiller le déploiement</strong></p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>L&apos;agent génère les fichiers requis, tels qu&apos;un script d&apos;automatisation (ex: <code className="text-[#58A6FF]">setup.sh</code>).</li>
                    <li>L&apos;agent propose d&apos;exécuter les commandes dans le terminal (ex: <code className="text-[#58A6FF]">gcloud run deploy</code>). Cliquez sur <strong>Accept</strong> pour valider l&apos;exécution.</li>
                    <li>Surveillez le panneau <strong>Inbox</strong> (en haut à gauche) pour identifier et approuver les tâches en attente (<code>Pending</code>) qui requièrent une intervention manuelle.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <p><strong>Step 4 : Valider l&apos;application en production</strong></p>
                  <p className="ml-4">
                    À la fin de l&apos;exécution, l&apos;agent lance une étape de validation pour confirmer que le service répond. Récupérez l&apos;URL du service Cloud Run fournie dans la sortie du terminal ou accédez directement à la console Google Cloud sous la section Cloud Run pour confirmer l&apos;état actif du service.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {nextStepButton}
        </StepCard>
      );
    case 8:
      return (
        <StepCard key="step8" number={8} title="Conclusion" icon={CheckCircle2}>
          <div className="space-y-8">
            <div className="p-5 bg-[#161B22] border border-[#238636]/50 rounded-[12px] flex items-center gap-4 shadow-xl">
              <CheckCircle2 className="flex-shrink-0 text-[#238636]" size={24} />
              <div className="text-[13px] text-[#C9D1D9]">
                <strong className="block text-[15px] mb-1 text-[#fff] font-bold uppercase tracking-wide">Codelab terminé !</strong>
                Félicitations, vous maîtrisez désormais le cycle de vie complet du développement agentique, d&apos;AI Studio à Antigravity.
              </div>
            </div>

            <div className="bg-[#161B22] border border-[#30363D] rounded-[12px] p-6 space-y-4">
              <h4 className="text-[16px] font-bold text-[#fff]">Résumé du Codelab</h4>
              <p className="text-[14px] leading-[1.6]">
                Félicitations pour avoir complété ce tutoriel ! Vous avez parcouru tout le flux de travail moderne du développement assisté par IA :
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                {[
                  "Prototypage rapide dans Google AI Studio",
                  "Déploiement initial sur GitHub et Cloud Run",
                  "Configuration avancée de l'IDE Antigravity",
                  "Utilisation d'Agents IA pour l'itération de code",
                  "Spécialisation d'Agents via les Agent Skills",
                  "Automatisation complète du déploiement"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-[13px] text-[#C9D1D9] bg-[#0D1117] p-3 rounded-[8px] border border-[#30363D]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#238636]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-[15px] font-bold text-[#fff] flex items-center gap-2">
                Documents & Liens de référence
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { label: "Google AI Studio Documentation", url: "https://ai.google.dev/aistudio" },
                  { label: "Antigravity Official Site", url: "https://antigravity.google/" },
                  { label: "Gemini API Documentation", url: "https://ai.google.dev/gemini-api/docs" },
                  { label: "Cloud Run Overview", url: "https://cloud.google.com/run" },
                  { label: "GitHub Integration Guide", url: "https://docs.github.com/en/apps" }
                ].map((link, i) => (
                  <a 
                    key={i} 
                    href={link.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-between p-3 rounded-[8px] bg-[#21262D] border border-[#30363D] hover:border-[#58A6FF] hover:bg-[#30363D] transition-all group"
                  >
                    <span className="text-[13px] font-medium text-[#C9D1D9] group-hover:text-[#fff]">{link.label}</span>
                    <ChevronRight size={14} className="text-[#8B949E]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-[#30363D] pt-8">
              <div className="flex flex-col items-center gap-6">
                <div className="text-center space-y-2">
                  <h4 className="text-[18px] font-bold text-[#fff]">Partagez votre réussite !</h4>
                  <p className="text-[13px] text-[#8B949E]">Montrez à votre réseau ce que vous avez appris aujourd&apos;hui.</p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-3">
                  <a 
                    href={mounted ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}` : '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A66C2] text-white font-bold text-[13px] hover:opacity-90 transition-opacity"
                  >
                    <Linkedin size={18} />
                    Partager sur LinkedIn
                  </a>
                  <a 
                    href={mounted ? `https://twitter.com/intent/tweet?text=${encodeURIComponent("J'ai terminé le codelab Build with AI Goma 2026 ! J'ai appris à prototyper avec AI Studio et Antigravity. #GoogleAI #BuildWithAI")}&url=${encodeURIComponent(window.location.href)}` : '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white font-bold text-[13px] border border-[#30363D] hover:bg-[#161B22] transition-colors"
                  >
                    <Twitter size={18} />
                    Poster sur X
                  </a>
                  <button 
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        navigator.clipboard.writeText(window.location.href);
                        alert("Lien copié dans le presse-papier !");
                      }
                    }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#238636] text-white font-bold text-[13px] hover:opacity-90 transition-opacity"
                  >
                    <LinkIcon size={18} />
                    Copier le lien
                  </button>
                </div>
              </div>
            </div>
          </div>
        </StepCard>
      );
    default:
      return null;
  }
};
