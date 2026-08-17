import { useMemo } from 'react';

import { App } from 'antd';

export function useAntd() {
  const { message, notification, modal: baseModal } = App.useApp();

  const modal = useMemo(() => {
    return {
      ...baseModal,
      confirm: (options) =>
        baseModal.confirm({
          title: 'Confirmation',
          closable: true,
          centered: true,

          cancelText: 'No',
          okType: 'primary',
          okText: 'Yes',
          ...options,
        }),
    };
  }, [baseModal]);

  return { message, notification, modal };
}
