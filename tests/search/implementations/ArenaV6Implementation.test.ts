import { expect, test } from '@jest/globals';
import { ArenaV6Implementation } from '../../../src/search/implementations/ArenaV6Implementation';
import { Services } from '../../../src/services/Services';
import { ProxymanHttpClient } from '../../ProxymanHttpClient';

const folder = `${__dirname}/../data/arenaV6`;
const services = new Services();

test.skip('Gets Libraries', async () => {
    // Skipped: No ArenaV6 services in updated service data (all upgraded to v7 or v8)
    const service = 'Redcar and Cleveland';
    const client = new ProxymanHttpClient(`${folder}/redcar-libraries.proxymanlogv2`);
    const impl = new ArenaV6Implementation(client);
    const result = await impl.getLibraries(services.getService(service));
    expect(result.name).toEqual(service);
    expect(result.branches.length).toBeGreaterThan(0);
});

test.skip('Gets Books', async () => {
    // Skipped: No ArenaV6 services in updated service data (all upgraded to v7 or v8)
    const service = 'Redcar and Cleveland';
    const client = new ProxymanHttpClient(`${folder}/redcar-search.proxymanlogv2`);
    const impl = new ArenaV6Implementation(client);
    const result = await impl.getBooks(services.getService(service), [
        '9780747532743',
        '9780141393049',
        '9780141439518',
        '9780174434696',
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