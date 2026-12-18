#!/usr/bin/env bash
# Plaintext is for local development only.
grpcurl -plaintext -d '{
  "filter": {
    "resourceNamespace": "drive",
    "resourceType": "document",
    "resourceId": "doc-123",
    "relation": "workspace",
    "subjectFilter": {
      "subjectNamespace": "rbac",
      "subjectType": "workspace",
      "subjectId": "workspace-1",
      "relation": ""
    }
  }
}' localhost:9081 kessel.inventory.v1beta2.KesselTupleService.DeleteTuples
