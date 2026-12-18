#!/usr/bin/env bash
# Plaintext is for local development only.
grpcurl -plaintext -d '{
  "upsert": true,
  "tuples": [{
    "resource": {"type": {"namespace": "drive", "name": "document"}, "id": "doc-123"},
    "relation": "workspace",
    "subject": {
      "subject": {"type": {"namespace": "rbac", "name": "workspace"}, "id": "workspace-1"}
    }
  }]
}' localhost:9081 kessel.inventory.v1beta2.KesselTupleService.CreateTuples
