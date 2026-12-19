import { Composition } from "remotion";
import { WannaCryShort } from "./WannaCryShort";

export const Root: React.FC = () => {
  return (
    <Composition
      id="WannaCryShort"
      component={WannaCryShort}
      durationInFrames={2060}
      fps={30}
      width={1440}
      height={2560}
      defaultProps={{}}
    />
  );
};
