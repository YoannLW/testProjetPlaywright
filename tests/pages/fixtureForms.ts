import {test as base} from '@playwright/test';
import { PomForms} from '../pages/pomForms';

type Fixture ={
    formulaire : PomForms;
};

const test = base.extend<Fixture>({
    formulaire: async ({page}, use) => {
        await use (new PomForms(page));
    },
});

const expect = base.expect;
export {test, expect};
