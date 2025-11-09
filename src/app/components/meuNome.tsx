import { FC } from "react";

const MeuNome: FC<{ name: string }> = (props) => {
  return (
    <div>
      {props.name}
    </div>
  );
};

export default MeuNome;
