import i18next, { type i18n } from 'i18next';

import AppContext from '../../common/appContext/appContext.js';
import { configure, providerName } from '../../common/appContext/i18n.js';
import { Provider } from '../../common/provider.js';

type Ii18n = i18n;
export { providerName, Ii18n };

configure(i18next, [`${__dirname}/../../common/appContext/i18n`]);

export function getI18n() {
  return AppContext.get().then(
    (cx) => cx.getProvider<Ii18n>(providerName),
  ).then(
    (provider: Provider<Ii18n>) => provider.get(),
  );
}
