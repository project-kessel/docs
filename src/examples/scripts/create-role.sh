#!/usr/bin/env bash
# Plaintext is for local development only.
grpcurl -plaintext -d '{
  "upsert": true,
  "tuples": [{
    "resource": {"type": {"namespace": "rbac", "name": "role"}, "id": "drive-viewer"},
    "relation": "drive_document_view",
    "subject": {
      "subject": {"type": {"namespace": "rbac", "name": "principal"}, "id": "*"}
    }
  }]
}' localhost:9081 kessel.inventory.v1beta2.KesselTupleService.CreateTuples
