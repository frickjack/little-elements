import AppContext from '../../../common/appContext/appContext.js';
import { getSharedState } from '../../../common/appContext/sharedState.js';
import { sleep } from '../../../common/mutexHelper.js';
import { getStage } from '../../test/util.js';
import { LittleAuthController } from '../authControl.js';
import { LittleAuthUI, newUserInfo, providerName as uiProviderName, stateKey } from '../authUi.js';

describe('the lw-auth-control custom element', () => {
  it('Can dance', () => {
    expect(true).toBe(true);
  });

  it('Can render an lw-auth-control', async () => {
    // make sure lw-auth-ui web-component is registered
    const cx = await AppContext.get();
    await cx.getProvider(uiProviderName);
    await window.customElements.whenDefined('lw-auth-ui');

    const stage = getStage('authcontrol1', 'LittleAuthController');
    const ui = document.createElement('lw-auth-ui') as LittleAuthUI;
    stage.appendChild(ui);
    // Give browser chance to render
    await sleep(100);
    expect(stage.querySelectorAll('lw-auth-ui').length).toBe(1);

    // Test state-changes before putting the controller onto the page
    const state = await getSharedState();
    expect(ui.user).toBe("anonymous");
    const testUser = 'testUser';
    await state.changeState(stateKey, () => newUserInfo(testUser));
    await sleep(100); // wait for state to propagate
    expect(ui.user).toBe(testUser);

    // TODO - mock out the fetch api that the controller uses
    await window.customElements.whenDefined('lw-auth-control');
    const control = document.createElement('lw-auth-control') as LittleAuthController;
    stage.appendChild(control);
    expect(stage.querySelectorAll('lw-auth-control').length).toBe(1);
  });
});
