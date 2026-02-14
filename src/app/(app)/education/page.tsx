import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';

const educationalContent = [
  {
    id: 'hygiene',
    title: 'Menstrual Hygiene 101',
    image: 'https://picsum.photos/seed/hygiene/800/400',
    dataAiHint: 'hygiene products',
    content: `Maintaining good hygiene during menstruation is crucial for preventing infections. Change your sanitary product (pad, tampon, or cup) every 4-6 hours. Wash your hands before and after. Clean the genital area with plain water; avoid harsh soaps or douching as they can disrupt the natural balance.`,
  },
  {
    id: 'myths',
    title: 'Myths vs. Facts',
    image: 'https://picsum.photos/seed/myths/800/400',
    dataAiHint: 'question mark',
    content: `Myth: You can't get pregnant during your period. Fact: While less likely, it is possible, especially for those with shorter or irregular cycles. Myth: Period blood is dirty. Fact: It's a natural combination of blood and tissue from the uterine lining. There is nothing unclean about it.`,
  },
  {
    id: 'pcos',
    title: 'Understanding PCOS',
    image: 'https://picsum.photos/seed/pcos/800/400',
    dataAiHint: 'woman thinking',
    content: `Polycystic Ovary Syndrome (PCOS) is a common hormonal disorder. Symptoms include irregular periods, excess androgen (male hormone) levels, and cysts on the ovaries. It can affect fertility and is linked to other health issues like insulin resistance. Management often involves lifestyle changes and medication.`,
  },
  {
    id: 'endometriosis',
    title: 'What is Endometriosis?',
    image: 'https://picsum.photos/seed/endo/800/400',
    dataAiHint: 'pain illustration',
    content: `Endometriosis is a painful condition where tissue similar to the lining inside the uterus grows outside the uterus. It can cause severe pelvic pain, especially during menstrual periods. Treatment may include pain medication or hormone therapy.`,
  },
];

export default function EducationPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-foreground">
          Educational Hub
        </h1>
        <p className="text-lg text-muted-foreground">
          Empower yourself with knowledge about your body.
        </p>
      </div>

      <div className="grid gap-8">
        {educationalContent.map((item) => (
          <Card key={item.id} className="overflow-hidden">
             <div className="relative h-48 w-full">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                data-ai-hint={item.dataAiHint}
              />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{item.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
