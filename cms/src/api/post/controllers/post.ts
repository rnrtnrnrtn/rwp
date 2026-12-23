/**
 * post controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::post.post', ({ strapi }) => ({
  async find(ctx: any) {
    const { results } = await strapi.services['api::post.post'].find(ctx);
    return results.map((p: any) => ({
      id: p.id,
      type: p.type,
      title: p.title,
      building: p.building,
      desc: p.description,
      date: p.date,
      status: p.status,
      author: p.author,
    }));
  },
}));