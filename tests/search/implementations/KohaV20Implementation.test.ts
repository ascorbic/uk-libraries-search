import { expect, test } from '@jest/globals';
import { Services } from '../../../src/services/Services';
import { ProxymanHttpClient } from '../../ProxymanHttpClient';
import { KohaV20Implementation } from '../../../src/search/implementations/KohaV20Implementation';

const folder = `${__dirname}/../data/kohaV20`;
const services = new Services();

test.skip('Gets Libraries', async () => {
    // Skipped: No KohaV20 services in updated service data (all mapped to KohaV22)
    const service = 'St Helens';
    const client = new ProxymanHttpClient(`${folder}/sthelens-libraries.proxymanlogv2`);
    const impl = new KohaV20Implementation(client);
    const result = await impl.getLibraries(services.getService(service));
    expect(result.name).toEqual(service);
    expect(result.branches.length).toBeGreaterThan(0);
});

test.skip('Gets Books', async () => {
    // Skipped: No KohaV20 services in updated service data (all mapped to KohaV22)
    const service = 'St Helens';
    const client = new ProxymanHttpClient(`${folder}/sthelens-search.proxymanlogv2`);
    const impl = new KohaV20Implementation(client);
    const result = await impl.getBooks(services.getService(service), [
        '9780747532743',
        '9780141187761',
        '9780141439518',
        '9780192834164',
        '9780007371464'
    ]);

    expect(result.length).toBeGreaterThan(0);
    expect(result[0].service).toEqual(service);
    expect(result[0].id).toBeDefined();
    expect(result[0].code).toBeDefined();
    expect(result[0].url).toBeDefined();
    expect(result[0].isbn).toBeDefined();
    expect(result[0].availability.length).toBeGreaterThan(0);
});