import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import axios from "axios";

export const provisionController = async (request: FastifyRequest, reply: FastifyReply) => {
  const tenantUniqueId = "tenant_" + Date.now();
  const ATLAS_PUBLIC_KEY = request.server.config.ATLAS_PROJECT_PUBLIC_KEY!;
  const ATLAS_PRIVATE_KEY = request.server.config.ATLAS_PROJECT_PRIVATE_KEY!;
  const ATLAS_PROJECT_ID = request.server.config.ATLAS_PROJECT_ID!;
  const projectId = ATLAS_PROJECT_ID;
  const auth = Buffer.from(`${ATLAS_PUBLIC_KEY}:${ATLAS_PRIVATE_KEY}`).toString("base64"); 
  const clusterName = tenantUniqueId;
  try {
    const response = await axios.post(
      `https://cloud.mongodb.com/api/atlas/v2/groups/${projectId}/clusters`,
      {
        name: clusterName,
        clusterType: "REPLICASET",
        providerSettings: {
          providerName: "AWS",
          regionName: "AP_SOUTH_1",
          instanceSizeName: "M10", // free tier
          backingProviderName: "AWS"
        }
      },
      {
        auth: {
          username: ATLAS_PUBLIC_KEY!,
          password: ATLAS_PRIVATE_KEY!,
        },
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/vnd.atlas.2023-01-01+json"
        }
      }
    );

    return response.data;
  } catch (err: any) {
    console.error("Error creating tenant cluster:", err.response?.data || err.message);
    throw err;
  }
  return { status: `${auth}`, uptime: process.uptime() };
};