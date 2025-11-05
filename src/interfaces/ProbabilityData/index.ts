import type { ExponentialData } from "../../types/ExponencialData";
import type { ExponentialProbInput } from "../../types/ExponentialProbInput";
import type { UniformData } from "../../types/UniformData";
import type { UniformProbInput } from "../../types/UniformProbInput";
import type { NormalProbInput } from "../../types/NormalProbInput";
import type { NormalData } from "../../types/NormalData";
import type { BinomialData } from "../../types/BinomialData";
import type { BinomialProbInput } from "../../types/BinomialProbInput";
import type { PoissonData } from "../../types/PoissonData";
import type { PoissonProbInput } from "../../types/PoissonProbInput";

export interface IProbabilityData {
    // vac
    distributionUniformData: UniformData;
    setDistributionUniformData: React.Dispatch<React.SetStateAction<UniformData>>;
    probabilityDistributionUniformData: UniformProbInput;
    setProbabilityDistributionUniformData: React.Dispatch<React.SetStateAction<UniformProbInput>>;

    distributionExponencialData: ExponentialData;
    setDistributionExponencialData: React.Dispatch<React.SetStateAction<ExponentialData>>;
    probabilityDistributionExponencialData: ExponentialProbInput;
    setProbabilityDistributionExponencialData: React.Dispatch<React.SetStateAction<ExponentialProbInput>>;
    
    distributionNormalData: NormalData;
    setDistributionNormalData: React.Dispatch<React.SetStateAction<NormalData>>;
    probabilityDistributionNormalData: NormalProbInput;
    setProbabilityDistributionNormalData: React.Dispatch<React.SetStateAction<NormalProbInput>>;

    // vad
    distributionBinomialData: BinomialData;
    setDistributionBinomialData: React.Dispatch<React.SetStateAction<BinomialData>>;
    probabilityDistributionBinomialData: BinomialProbInput;
    setProbabilityDistributionBinomialData: React.Dispatch<React.SetStateAction<BinomialProbInput>>
    
    distributionPoissonData: PoissonData;
    setDistributionPoissonData: React.Dispatch<React.SetStateAction<PoissonData>>;
    probabilityDistributionPoissonData: PoissonProbInput;
    setProbabilityDistributionPoissonData: React.Dispatch<React.SetStateAction<PoissonProbInput>>;
}