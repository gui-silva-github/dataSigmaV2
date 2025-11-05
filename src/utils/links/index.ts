import type { INavConfig } from "../../interfaces/NavConfig";
import { FaTable, FaTextWidth, FaGripLines, FaDiceSix, FaListAlt, FaCalculator, FaTextHeight, FaChartArea, FaSquarespace } from 'react-icons/fa';

const descriptiveNav: INavConfig[] = [
    { icon: FaTextWidth, label: 'Texto', to: '/text' },
    { icon: FaTable, label: 'Tabela', to: '/table' },
    { icon: FaGripLines, label: 'Classe', to: '/class' }
]

const vacNav: INavConfig[] = [
    { icon: FaDiceSix, label: 'Distribuição Uniforme', to: '/vac/uniform' },
    { icon: FaSquarespace, label: 'Distribuição Exponencial', to: '/vac/exponencial' },
    { icon: FaChartArea, label: 'Distribuição Normal', to: '/vac/normal' }
]

const vadNav: INavConfig[] = [
    { icon: FaListAlt, label: 'Distribuição Binomial', to: '/vad/binomial' },
    { icon: FaTextHeight, label: 'Distribuição Poisson', to: '/vad/poisson' }
]

const equationsNav: INavConfig[] = [
    { icon: FaCalculator, label: 'Equação do 1º Grau', to: '/first-equation' },
]

export const getNavLinks = (currentPath: string): INavConfig[] | null => {
    if (['/text', '/table', '/class'].includes(currentPath)) {
        
        let links: INavConfig[] = [];

        if (currentPath === '/text') {
            links.push(descriptiveNav.find(n => n.to === '/text')!);
            links.push(descriptiveNav.find(n => n.to === '/table')!);
        
        } else if (currentPath === '/table') {
            links.push(descriptiveNav.find(n => n.to === '/table')!);
            links.push(descriptiveNav.find(n => n.to === '/text')!);
        
        } else if (currentPath === '/class') {
            links.push(descriptiveNav.find(n => n.to === '/class')!);
        }
        
        if (currentPath === '/text') {
            return [descriptiveNav.find(n => n.to === '/table')!];
        } else if (currentPath === '/table') {
            return [descriptiveNav.find(n => n.to === '/text')!];
        } else if (currentPath === '/class') {
            return []; 
        }

        return links; 
    }
    
    if (currentPath.startsWith('/vac/')) {
        return vacNav.filter(nav => nav.to !== currentPath)
    }

    if (currentPath.startsWith('/vad/')) {
        return vadNav.filter(nav => nav.to !== currentPath);
    }

    if (currentPath.startsWith('/first-equation')) {
        return equationsNav.filter(nav => nav.to !== currentPath);
    }

    return null;
}