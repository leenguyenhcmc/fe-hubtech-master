import React from 'react';
import ReactPlayer from 'react-player';

import { CModal } from './styles';

type ViewVideoModalProps = {
  visible: boolean;
  onCancel: () => void;
  url: string;
};

const ViewVideoModal = ({ url, visible, onCancel }: ViewVideoModalProps) => {
  const [play, setPlay] = React.useState(false);
  const playerRef = React.useRef(null);

  React.useEffect(() => {
    if (visible) {
      setPlay(true);
    }
  }, [visible]);

  return (
    <CModal
      visible={visible}
      centered
      onCancel={() => {
        setPlay(false);
        onCancel();
      }}
      destroyOnClose
    >
      <ReactPlayer ref={playerRef} playing={play} url={url} width="100%" height="100%" controls />
    </CModal>
  );
};

export default ViewVideoModal;
