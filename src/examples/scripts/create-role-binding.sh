#!/usr/bin/env bash
# Plaintext is for local development only.
grpcurl -plaintext -d '{
  "upsert": true,
  "tuples": [
    {
      "resource": {"type": {"namespace": "rbac", "name": "role_binding"}, "id": "binding-1"},
      "relation": "granted",
      "subject": {
        "subject": {"type": {"namespace": "rbac", "name": "role"}, "id": "drive-viewer"}
      }
    },
    {
      "resource": {"type": {"namespace": "rbac", "name": "role_binding"}, "id": "binding-1"},
      "relation": "subject",
      "subject": {
        "subject": {"type": {"namespace": "rbac", "name": "principal"}, "id": "sarah"}
      }
    },
    {
      "resource": {"type": {"namespace": "rbac", "name": "workspace"}, "id": "workspace-1"},
      "relation": "user_grant",
      "subject": {
        "subject": {"type": {"namespace": "rbac", "name": "role_binding"}, "id": "binding-1"}
      }
    }
  ]
}' localhost:9081 kessel.inventory.v1beta2.KesselTupleService.CreateTuples
